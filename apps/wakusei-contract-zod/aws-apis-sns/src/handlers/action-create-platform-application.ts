import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreatePlatformApplication = os.getActionCreatePlatformApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreatePlatformApplication = os.postActionCreatePlatformApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
