import { initTRPC } from '@trpc/server'
import { v1OutputFormatRouter } from './v1-output-format'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ v1OutputFormat: v1OutputFormatRouter, v1: v1Router })
