import { initTRPC } from '@trpc/server'
import { rdcerRouter } from './rdcer'
import { regriiRouter } from './regrii'
import { rmcerRouter } from './rmcer'

const t = initTRPC.create()

export const appRouter = t.router({ rdcer: rdcerRouter, regrii: regriiRouter, rmcer: rmcerRouter })
