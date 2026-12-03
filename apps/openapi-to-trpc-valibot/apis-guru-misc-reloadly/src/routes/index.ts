import { initTRPC } from '@trpc/server'
import { questionsRouter } from './questions'

const t = initTRPC.create()

export const appRouter = t.router({ questions: questionsRouter })
