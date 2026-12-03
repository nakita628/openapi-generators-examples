import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourcesResourceArnTags = os.getResourcesResourceArnTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postResourcesResourceArnTags = os.postResourcesResourceArnTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteResourcesResourceArnTagsKeys = os.deleteResourcesResourceArnTagsKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
