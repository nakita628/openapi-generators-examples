import { initTRPC } from '@trpc/server'
import { appWebhooksRouter } from './app-webhooks'
import { webhooksJournalRouter } from './webhooks-journal'

const t = initTRPC.create()

export const appRouter = t.router({
  appWebhooks: appWebhooksRouter,
  webhooksJournal: webhooksJournalRouter,
})
