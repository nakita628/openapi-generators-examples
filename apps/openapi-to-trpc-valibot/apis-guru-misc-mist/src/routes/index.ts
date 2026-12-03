import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { webhookExampleRouter } from './webhook-example'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, webhookExample: webhookExampleRouter })
