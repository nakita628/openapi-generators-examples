import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRebalanceSlotsInGlobalReplicationGroup =
  os.getActionRebalanceSlotsInGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRebalanceSlotsInGlobalReplicationGroup =
  os.postActionRebalanceSlotsInGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
