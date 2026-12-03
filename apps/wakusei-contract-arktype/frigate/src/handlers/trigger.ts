import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTriggerEmbedding = os.postTriggerEmbedding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTriggerEmbeddingCameraNameName = os.putTriggerEmbeddingCameraNameName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTriggerEmbeddingCameraNameName = os.deleteTriggerEmbeddingCameraNameName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
