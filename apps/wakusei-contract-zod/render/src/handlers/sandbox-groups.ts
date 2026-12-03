import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSandboxGroups = os.getSandboxGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxGroups = os.postSandboxGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxGroupsSandboxGroupId = os.getSandboxGroupsSandboxGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSandboxGroupsSandboxGroupId = os.patchSandboxGroupsSandboxGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxGroupsSandboxGroupIdCredentials =
  os.getSandboxGroupsSandboxGroupIdCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxGroupsSandboxGroupIdCredentials =
  os.postSandboxGroupsSandboxGroupIdCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxGroupsSandboxGroupIdCredentialsCredentialId =
  os.getSandboxGroupsSandboxGroupIdCredentialsCredentialId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSandboxGroupsSandboxGroupIdCredentialsCredentialId =
  os.deleteSandboxGroupsSandboxGroupIdCredentialsCredentialId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSandboxGroupsSandboxGroupIdCredentialsCredentialId =
  os.patchSandboxGroupsSandboxGroupIdCredentialsCredentialId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions =
  os.getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore =
  os.postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxGroupsSandboxGroupIdBuilds = os.getSandboxGroupsSandboxGroupIdBuilds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxGroupsSandboxGroupIdBuilds =
  os.postSandboxGroupsSandboxGroupIdBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxGroupsSandboxGroupIdBuildsBuildId =
  os.getSandboxGroupsSandboxGroupIdBuildsBuildId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSandboxGroupsSandboxGroupIdBuildsBuildId =
  os.deleteSandboxGroupsSandboxGroupIdBuildsBuildId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxGroupsSandboxGroupIdSnapshots =
  os.getSandboxGroupsSandboxGroupIdSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId =
  os.getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId =
  os.deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId.handler(async ({ input }) => { throw new Error('Not implemented') })
