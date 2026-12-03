import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateTagsForResource = os.getActionUpdateTagsForResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateTagsForResource = os.postActionUpdateTagsForResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
