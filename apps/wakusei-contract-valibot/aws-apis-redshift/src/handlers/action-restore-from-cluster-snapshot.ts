import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreFromClusterSnapshot = os.getActionRestoreFromClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRestoreFromClusterSnapshot = os.postActionRestoreFromClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
