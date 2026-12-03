import { initTRPC } from '@trpc/server'
import { readRouter } from './read'
import { recognizeTextRouter } from './recognize-text'
import { textOperationsRouter } from './text-operations'

const t = initTRPC.create()

export const appRouter = t.router({
  read: readRouter,
  recognizeText: recognizeTextRouter,
  textOperations: textOperationsRouter,
})
