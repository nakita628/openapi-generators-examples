import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeFastSnapshotRestores =
  os.getActionDescribeFastSnapshotRestores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeFastSnapshotRestores =
  os.postActionDescribeFastSnapshotRestores.handler(async ({ input }) => { throw new Error('Not implemented') })
