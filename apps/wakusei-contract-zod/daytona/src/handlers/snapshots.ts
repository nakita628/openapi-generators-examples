import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSnapshots = os.getSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnapshots = os.postSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotsId = os.getSnapshotsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSnapshotsId = os.deleteSnapshotsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotsIdBuildLogs = os.getSnapshotsIdBuildLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotsIdBuildLogsUrl = os.getSnapshotsIdBuildLogsUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSnapshotsIdActivate = os.postSnapshotsIdActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnapshotsIdDeactivate = os.postSnapshotsIdDeactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
