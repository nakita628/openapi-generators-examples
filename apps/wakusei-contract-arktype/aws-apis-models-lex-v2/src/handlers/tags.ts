import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTagsResourceARN = os.getTagsResourceARN.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsResourceARN = os.postTagsResourceARN.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsResourceARNTagKeys = os.deleteTagsResourceARNTagKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
