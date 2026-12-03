import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSnapshotCopyGrant = os.getActionCreateSnapshotCopyGrant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateSnapshotCopyGrant = os.postActionCreateSnapshotCopyGrant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
