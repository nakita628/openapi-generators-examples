import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListInstanceProfileTags = os.getActionListInstanceProfileTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListInstanceProfileTags = os.postActionListInstanceProfileTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
