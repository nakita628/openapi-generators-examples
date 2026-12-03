import { initTRPC } from '@trpc/server'
import { codeRouter } from './code'

const t = initTRPC.create()

export const appRouter = t.router({ code: codeRouter })
