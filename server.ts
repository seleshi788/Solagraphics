import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { requireAuth, AuthRequest } from './src/middleware/auth.ts';
import { getOrCreateUser } from './src/db/users.ts';
import { db } from './src/db/index.ts';
import { quotes, users } from './src/db/schema.ts';
import { eq, desc } from 'drizzle-orm';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API Route - Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Secure User Registration/Sync
  app.post("/api/register", requireAuth, async (req: AuthRequest, res) => {
    try {
      const userUid = req.user!.uid;
      const userEmail = req.user!.email || '';
      const user = await getOrCreateUser(userUid, userEmail);
      res.json({ success: true, user });
    } catch (error: any) {
      console.error('Error registering user:', error);
      res.status(500).json({ error: 'Failed to synchronize user session' });
    }
  });

  // Secure Get User Quotes
  app.get("/api/quotes", requireAuth, async (req: AuthRequest, res) => {
    try {
      const userUid = req.user!.uid;
      
      const dbUser = await db.select().from(users).where(eq(users.uid, userUid)).limit(1);
      const currentUser = dbUser[0];
      if (!currentUser) {
        return res.json([]);
      }

      const userQuotes = await db.select().from(quotes)
        .where(eq(quotes.userId, currentUser.id))
        .orderBy(desc(quotes.createdAt));

      // Map back to format expected by client
      const formatted = userQuotes.map(q => ({
        ...q,
        createdAt: q.createdAt.toISOString()
      }));

      res.json(formatted);
    } catch (error: any) {
      console.error('Error fetching quotes:', error);
      res.status(500).json({ error: 'Failed to fetch quotes from Cloud SQL' });
    }
  });

  // Secure Save Quote
  app.post("/api/quotes", requireAuth, async (req: AuthRequest, res) => {
    try {
      const userUid = req.user!.uid;
      const userEmail = req.user!.email || '';

      const currentUser = await getOrCreateUser(userUid, userEmail);
      const quoteData = req.body;

      await db.insert(quotes).values({
        id: quoteData.id,
        userId: currentUser.id,
        serviceId: quoteData.serviceId,
        productType: quoteData.productType,
        quantity: quoteData.quantity,
        size: quoteData.size,
        paperType: quoteData.paperType || null,
        finish: quoteData.finish || null,
        pages: quoteData.pages || null,
        urgent: quoteData.urgent,
        notes: quoteData.notes || null,
        contactName: quoteData.contactName,
        contactEmail: quoteData.contactEmail,
        contactPhone: quoteData.contactPhone || null,
        estimatedPrice: Number(quoteData.estimatedPrice),
        status: quoteData.status || 'pending',
        createdAt: quoteData.createdAt ? new Date(quoteData.createdAt) : new Date(),
      });

      res.json({ success: true });
    } catch (error: any) {
      console.error('Error saving quote:', error);
      res.status(500).json({ error: 'Failed to save quote in Cloud SQL' });
    }
  });

  // Secure Clear Quotes
  app.post("/api/quotes/clear", requireAuth, async (req: AuthRequest, res) => {
    try {
      const userUid = req.user!.uid;
      
      const dbUser = await db.select().from(users).where(eq(users.uid, userUid)).limit(1);
      const currentUser = dbUser[0];
      if (!currentUser) {
        return res.json({ success: true, count: 0 });
      }

      const deleted = await db.delete(quotes).where(eq(quotes.userId, currentUser.id)).returning();
      res.json({ success: true, count: deleted.length });
    } catch (error: any) {
      console.error('Error clearing quotes:', error);
      res.status(500).json({ error: 'Failed to clear quotes in Cloud SQL' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
