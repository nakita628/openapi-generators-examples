import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDecreaseNodeGroupsInGlobalReplicationGroup =
  os.getActionDecreaseNodeGroupsInGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDecreaseNodeGroupsInGlobalReplicationGroup =
  os.postActionDecreaseNodeGroupsInGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
