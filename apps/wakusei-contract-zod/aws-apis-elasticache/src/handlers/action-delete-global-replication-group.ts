import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteGlobalReplicationGroup =
  os.getActionDeleteGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteGlobalReplicationGroup =
  os.postActionDeleteGlobalReplicationGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
