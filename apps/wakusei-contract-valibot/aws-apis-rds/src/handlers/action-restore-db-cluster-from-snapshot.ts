import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreDBClusterFromSnapshot =
  os.getActionRestoreDBClusterFromSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRestoreDBClusterFromSnapshot =
  os.postActionRestoreDBClusterFromSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
