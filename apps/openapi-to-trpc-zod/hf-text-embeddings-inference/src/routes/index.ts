import { initTRPC } from '@trpc/server'
import { decodeRouter } from './decode'
import { embedRouter } from './embed'
import { embedAllRouter } from './embed-all'
import { embedSparseRouter } from './embed-sparse'
import { healthRouter } from './health'
import { infoRouter } from './info'
import { metricsRouter } from './metrics'
import { predictRouter } from './predict'
import { rerankRouter } from './rerank'
import { similarityRouter } from './similarity'
import { tokenizeRouter } from './tokenize'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({
  decode: decodeRouter,
  embed: embedRouter,
  embedAll: embedAllRouter,
  embedSparse: embedSparseRouter,
  health: healthRouter,
  info: infoRouter,
  metrics: metricsRouter,
  predict: predictRouter,
  rerank: rerankRouter,
  similarity: similarityRouter,
  tokenize: tokenizeRouter,
  v1: v1Router,
})
