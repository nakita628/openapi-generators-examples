import { initTRPC } from '@trpc/server'
import { messagesRouter } from './messages'

const t = initTRPC.create()

export const appRouter = t.router({ messages: messagesRouter })
