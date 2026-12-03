import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateOrUpdateTags = os.getActionCreateOrUpdateTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateOrUpdateTags = os.postActionCreateOrUpdateTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
