import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIngestPipeline = os.getIngestPipeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIngestPipelineSimulate = os.getIngestPipelineSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIngestPipelineSimulate = os.postIngestPipelineSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIngestPipelineId = os.getIngestPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIngestPipelineId = os.putIngestPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIngestPipelineId = os.deleteIngestPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIngestPipelineIdSimulate = os.getIngestPipelineIdSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIngestPipelineIdSimulate = os.postIngestPipelineIdSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIngestProcessorGrok = os.getIngestProcessorGrok.handler(async ({ input }) => { throw new Error('Not implemented') })
