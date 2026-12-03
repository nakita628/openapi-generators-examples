import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreatePlatformVersion = os.getActionCreatePlatformVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreatePlatformVersion = os.postActionCreatePlatformVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
