import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifySnapshotAttribute = os.getActionModifySnapshotAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifySnapshotAttribute = os.postActionModifySnapshotAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
