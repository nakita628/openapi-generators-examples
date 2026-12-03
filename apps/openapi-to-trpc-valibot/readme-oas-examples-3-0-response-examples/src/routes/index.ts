import { initTRPC } from '@trpc/server'
import { exampleRouter } from './example'
import { examplesRouter } from './examples'

const t = initTRPC.create()

export const appRouter = t.router({ example: exampleRouter, examples: examplesRouter })
