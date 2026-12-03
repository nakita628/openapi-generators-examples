import { initTRPC } from '@trpc/server'
import { searchRouter } from './search'
import { contentsRouter } from './contents'
import { answerRouter } from './answer'
import { findSimilarRouter } from './find-similar'
import { monitorsRouter } from './monitors'
import { agentRouter } from './agent'
import { batchesRouter } from './batches'
import { v0Router } from './v0'

const t = initTRPC.create()

export const appRouter = t.router({
  search: searchRouter,
  contents: contentsRouter,
  answer: answerRouter,
  findSimilar: findSimilarRouter,
  monitors: monitorsRouter,
  agent: agentRouter,
  batches: batchesRouter,
  v0: v0Router,
})
