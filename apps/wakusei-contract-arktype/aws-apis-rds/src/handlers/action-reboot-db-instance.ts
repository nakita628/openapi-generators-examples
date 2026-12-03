import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRebootDBInstance = os.getActionRebootDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRebootDBInstance = os.postActionRebootDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
