import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTagsResourceArn = os.getTagsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsResourceArn = os.postTagsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsResourceArnTagKeys = os.deleteTagsResourceArnTagKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
