import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeletePlatformApplication = os.getActionDeletePlatformApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeletePlatformApplication = os.postActionDeletePlatformApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
