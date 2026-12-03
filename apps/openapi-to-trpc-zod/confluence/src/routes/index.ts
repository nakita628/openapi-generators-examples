import { initTRPC } from '@trpc/server'
import { wikiRouter } from './wiki'

const t = initTRPC.create()

export const appRouter = t.router({ wiki: wikiRouter })
