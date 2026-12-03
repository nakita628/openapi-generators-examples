import { initTRPC } from '@trpc/server'
import { customsearchRouter } from './customsearch'

const t = initTRPC.create()

export const appRouter = t.router({ customsearch: customsearchRouter })
