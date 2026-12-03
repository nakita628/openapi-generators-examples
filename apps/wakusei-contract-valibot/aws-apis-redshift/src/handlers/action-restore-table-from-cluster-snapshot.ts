import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreTableFromClusterSnapshot =
  os.getActionRestoreTableFromClusterSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRestoreTableFromClusterSnapshot =
  os.postActionRestoreTableFromClusterSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
