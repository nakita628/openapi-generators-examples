import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateGlobalReplicationGroup =
  os.getActionDisassociateGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateGlobalReplicationGroup =
  os.postActionDisassociateGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
