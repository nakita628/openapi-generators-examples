import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { blogRouter } from './blog'
import { esRouter } from './es'
import { glossaryRouter } from './glossary'
import { questionRouter } from './question'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  blog: blogRouter,
  es: esRouter,
  glossary: glossaryRouter,
  question: questionRouter,
  root: rootRouter,
})
