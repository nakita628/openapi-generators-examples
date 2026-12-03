import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCopyClusterSnapshot = os.getActionCopyClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCopyClusterSnapshot = os.postActionCopyClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
