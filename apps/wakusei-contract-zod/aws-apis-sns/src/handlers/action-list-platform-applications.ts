import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListPlatformApplications = os.getActionListPlatformApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListPlatformApplications = os.postActionListPlatformApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
