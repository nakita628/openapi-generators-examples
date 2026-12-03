import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableSnapshotCopy = os.getActionDisableSnapshotCopy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisableSnapshotCopy = os.postActionDisableSnapshotCopy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
