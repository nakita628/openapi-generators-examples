import { initTRPC } from '@trpc/server'
import { rdcerRouter } from './rdcer'
import { ror1bRouter } from './ror1b'

const t = initTRPC.create()

export const appRouter = t.router({ rdcer: rdcerRouter, ror1b: ror1bRouter })
