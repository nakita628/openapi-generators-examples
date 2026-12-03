import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTagsWorkloadArn = os.getTagsWorkloadArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsWorkloadArn = os.postTagsWorkloadArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsWorkloadArnTagKeys = os.deleteTagsWorkloadArnTagKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
