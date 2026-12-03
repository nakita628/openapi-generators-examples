import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyClusterDbRevision = os.getActionModifyClusterDbRevision.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyClusterDbRevision = os.postActionModifyClusterDbRevision.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
