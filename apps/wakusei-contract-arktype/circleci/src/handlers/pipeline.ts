import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPipeline = os.getPipeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPipelineContinue = os.postPipelineContinue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPipelinePipelineId = os.getPipelinePipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPipelinePipelineIdConfig = os.getPipelinePipelineIdConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPipelinePipelineIdWorkflow = os.getPipelinePipelineIdWorkflow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPipelinePipelineIdValues = os.getPipelinePipelineIdValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
