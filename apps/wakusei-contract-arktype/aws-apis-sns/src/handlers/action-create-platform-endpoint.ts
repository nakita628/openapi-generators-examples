import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreatePlatformEndpoint = os.getActionCreatePlatformEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreatePlatformEndpoint = os.postActionCreatePlatformEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
