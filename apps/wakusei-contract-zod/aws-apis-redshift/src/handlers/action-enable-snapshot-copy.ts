import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableSnapshotCopy = os.getActionEnableSnapshotCopy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableSnapshotCopy = os.postActionEnableSnapshotCopy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
