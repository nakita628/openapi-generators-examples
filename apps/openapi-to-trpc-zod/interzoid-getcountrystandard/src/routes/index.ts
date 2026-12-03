import { initTRPC } from '@trpc/server'
import { getcountrystandardRouter } from './getcountrystandard'

const t = initTRPC.create()

export const appRouter = t.router({ getcountrystandard: getcountrystandardRouter })
