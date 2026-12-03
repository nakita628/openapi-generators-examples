import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSnapshotCopyGrant = os.getActionDeleteSnapshotCopyGrant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteSnapshotCopyGrant = os.postActionDeleteSnapshotCopyGrant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
