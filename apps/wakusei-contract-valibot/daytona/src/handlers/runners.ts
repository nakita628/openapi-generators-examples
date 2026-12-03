import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRunners = os.getRunners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRunners = os.postRunners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRunnersMe = os.getRunnersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRunnersBySandboxSandboxId = os.getRunnersBySandboxSandboxId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRunnersBySnapshotRef = os.getRunnersBySnapshotRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRunnersId = os.getRunnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRunnersId = os.deleteRunnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRunnersIdFull = os.getRunnersIdFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRunnersIdScheduling = os.patchRunnersIdScheduling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRunnersIdDraining = os.patchRunnersIdDraining.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRunnersHealthcheck = os.postRunnersHealthcheck.handler(async ({ input }) => { throw new Error('Not implemented') })
