import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListTagsForResource = os.getActionListTagsForResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListTagsForResource = os.postActionListTagsForResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
