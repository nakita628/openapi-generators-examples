import { initTRPC } from '@trpc/server'
import { pathRouter } from './path'
import { uploadsRouter } from './uploads'

const t = initTRPC.create()

export const appRouter = t.router({ path: pathRouter, uploads: uploadsRouter })
