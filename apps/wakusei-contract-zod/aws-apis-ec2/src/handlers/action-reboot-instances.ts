import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRebootInstances = os.getActionRebootInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRebootInstances = os.postActionRebootInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
