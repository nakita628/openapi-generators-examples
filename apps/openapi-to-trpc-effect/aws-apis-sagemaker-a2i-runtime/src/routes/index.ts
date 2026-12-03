import { initTRPC } from '@trpc/server'
import { humanLoopsRouter } from './human-loops'
import { humanLoopsFlowDefinitionArnRouter } from './human-loops-flow-definition-arn'

const t = initTRPC.create()

export const appRouter = t.router({
  humanLoops: humanLoopsRouter,
  humanLoopsFlowDefinitionArn: humanLoopsFlowDefinitionArnRouter,
})
