import { initTRPC } from '@trpc/server'
import { translateRouter } from './translate'

const t = initTRPC.create()

export const appRouter = t.router({ translate: translateRouter })
