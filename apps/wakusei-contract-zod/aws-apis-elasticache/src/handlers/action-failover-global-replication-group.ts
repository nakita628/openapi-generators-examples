import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionFailoverGlobalReplicationGroup =
  os.getActionFailoverGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionFailoverGlobalReplicationGroup =
  os.postActionFailoverGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
