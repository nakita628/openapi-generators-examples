import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListPlatformVersions = os.getActionListPlatformVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListPlatformVersions = os.postActionListPlatformVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
