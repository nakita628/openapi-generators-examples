import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyClusterSnapshot = os.getActionModifyClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyClusterSnapshot = os.postActionModifyClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
