import { initTRPC } from '@trpc/server'
import { getcitymatchRouter } from './getcitymatch'

const t = initTRPC.create()

export const appRouter = t.router({ getcitymatch: getcitymatchRouter })
