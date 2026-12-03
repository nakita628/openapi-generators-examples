import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachTrafficSources = os.getActionAttachTrafficSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachTrafficSources = os.postActionAttachTrafficSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
