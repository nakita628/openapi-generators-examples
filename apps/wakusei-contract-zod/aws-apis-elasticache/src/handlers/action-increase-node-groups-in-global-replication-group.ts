import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionIncreaseNodeGroupsInGlobalReplicationGroup =
  os.getActionIncreaseNodeGroupsInGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionIncreaseNodeGroupsInGlobalReplicationGroup =
  os.postActionIncreaseNodeGroupsInGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
