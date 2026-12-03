import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyGlobalReplicationGroup =
  os.getActionModifyGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyGlobalReplicationGroup =
  os.postActionModifyGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
