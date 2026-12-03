import { initTRPC } from '@trpc/server'
import { testRouter } from './test'
import { test2Router } from './test2'

const t = initTRPC.create()

export const appRouter = t.router({ test: testRouter, test2: test2Router })
