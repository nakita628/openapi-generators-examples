import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableFastSnapshotRestores = os.getActionEnableFastSnapshotRestores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableFastSnapshotRestores = os.postActionEnableFastSnapshotRestores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
