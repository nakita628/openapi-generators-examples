import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchableSnapshotsCacheStats = os.getSearchableSnapshotsCacheStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchableSnapshotsNodeIdCacheStats =
  os.getSearchableSnapshotsNodeIdCacheStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchableSnapshotsCacheClear = os.postSearchableSnapshotsCacheClear.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchableSnapshotsStats = os.getSearchableSnapshotsStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
