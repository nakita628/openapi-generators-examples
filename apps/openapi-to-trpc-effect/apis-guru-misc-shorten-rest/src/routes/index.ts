import { initTRPC } from '@trpc/server'
import { aliasesRouter } from './aliases'
import { clicksRouter } from './clicks'

const t = initTRPC.create()

export const appRouter = t.router({ aliases: aliasesRouter, clicks: clicksRouter })
