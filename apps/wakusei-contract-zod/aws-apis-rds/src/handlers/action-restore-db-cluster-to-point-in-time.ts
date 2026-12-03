import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreDBClusterToPointInTime =
  os.getActionRestoreDBClusterToPointInTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRestoreDBClusterToPointInTime =
  os.postActionRestoreDBClusterToPointInTime.handler(async ({ input }) => { throw new Error('Not implemented') })
