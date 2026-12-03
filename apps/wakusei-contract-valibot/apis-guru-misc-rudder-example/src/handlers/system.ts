import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSystemArchivesArchiveKind = os.getSystemArchivesArchiveKind.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSystemArchivesArchiveKind = os.postSystemArchivesArchiveKind.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSystemArchivesArchiveKindRestoreArchiveRestoreKind =
  os.postSystemArchivesArchiveKindRestoreArchiveRestoreKind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemArchivesArchiveKindZipCommitId =
  os.getSystemArchivesArchiveKindZipCommitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemHealthcheck = os.getSystemHealthcheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemInfo = os.getSystemInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemMaintenancePurgeSoftware = os.postSystemMaintenancePurgeSoftware.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSystemRegeneratePolicies = os.postSystemRegeneratePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSystemReload = os.postSystemReload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemReloadGroups = os.postSystemReloadGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemReloadTechniques = os.postSystemReloadTechniques.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemStatus = os.getSystemStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemUpdatePolicies = os.postSystemUpdatePolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
