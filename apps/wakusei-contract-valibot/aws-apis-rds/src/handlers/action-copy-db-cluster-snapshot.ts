import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCopyDBClusterSnapshot = os.getActionCopyDBClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCopyDBClusterSnapshot = os.postActionCopyDBClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
