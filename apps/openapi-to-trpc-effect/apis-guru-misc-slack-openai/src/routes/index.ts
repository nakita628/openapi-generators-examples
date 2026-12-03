import { initTRPC } from '@trpc/server'
import { aiAlphaSearchMessagesRouter } from './ai-alpha-search-messages'

const t = initTRPC.create()

export const appRouter = t.router({ aiAlphaSearchMessages: aiAlphaSearchMessagesRouter })
