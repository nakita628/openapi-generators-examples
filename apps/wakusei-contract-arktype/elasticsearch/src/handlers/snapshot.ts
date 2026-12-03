import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSnapshotRepositorySnapshotMount = os.postSnapshotRepositorySnapshotMount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSnapshotRepositoryCleanup = os.postSnapshotRepositoryCleanup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSnapshotRepositorySnapshotCloneTargetSnapshot =
  os.putSnapshotRepositorySnapshotCloneTargetSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotRepositorySnapshot = os.getSnapshotRepositorySnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSnapshotRepositorySnapshot = os.postSnapshotRepositorySnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSnapshotRepositorySnapshot = os.putSnapshotRepositorySnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSnapshotRepositorySnapshot = os.deleteSnapshotRepositorySnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSnapshotRepository = os.getSnapshotRepository.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnapshotRepository = os.postSnapshotRepository.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSnapshotRepository = os.putSnapshotRepository.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSnapshotRepository = os.deleteSnapshotRepository.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshot = os.getSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnapshotRepositoryAnalyze = os.postSnapshotRepositoryAnalyze.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSnapshotRepositoryVerifyIntegrity =
  os.postSnapshotRepositoryVerifyIntegrity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnapshotRepositorySnapshotRestore =
  os.postSnapshotRepositorySnapshotRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotStatus = os.getSnapshotStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotRepositoryStatus = os.getSnapshotRepositoryStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSnapshotRepositorySnapshotStatus = os.getSnapshotRepositorySnapshotStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSnapshotRepositoryVerify = os.postSnapshotRepositoryVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
