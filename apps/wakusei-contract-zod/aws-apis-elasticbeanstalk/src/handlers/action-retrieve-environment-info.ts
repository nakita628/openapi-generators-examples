import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRetrieveEnvironmentInfo = os.getActionRetrieveEnvironmentInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRetrieveEnvironmentInfo = os.postActionRetrieveEnvironmentInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
