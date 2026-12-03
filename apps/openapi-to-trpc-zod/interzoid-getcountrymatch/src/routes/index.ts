import { initTRPC } from '@trpc/server'
import { getcountrymatchRouter } from './getcountrymatch'

const t = initTRPC.create()

export const appRouter = t.router({ getcountrymatch: getcountrymatchRouter })
