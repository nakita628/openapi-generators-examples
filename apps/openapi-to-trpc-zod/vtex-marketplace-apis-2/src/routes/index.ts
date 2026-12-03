import { initTRPC } from '@trpc/server'
import { suggestionsRouter } from './suggestions'

const t = initTRPC.create()

export const appRouter = t.router({ suggestions: suggestionsRouter })
