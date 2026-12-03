import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMediaCapturePipelines = os.getMediaCapturePipelines.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMediaCapturePipelines = os.postMediaCapturePipelines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMediaCapturePipelinesMediaPipelineId =
  os.getMediaCapturePipelinesMediaPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMediaCapturePipelinesMediaPipelineId =
  os.deleteMediaCapturePipelinesMediaPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
