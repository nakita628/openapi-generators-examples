import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemoveTagsFromResource = os.getActionRemoveTagsFromResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRemoveTagsFromResource = os.postActionRemoveTagsFromResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
