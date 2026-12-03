import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListSAMLProviderTags = os.getActionListSAMLProviderTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListSAMLProviderTags = os.postActionListSAMLProviderTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
