import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdminRunners = os.getAdminRunners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminRunners = os.postAdminRunners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminRunnersId = os.getAdminRunnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminRunnersId = os.deleteAdminRunnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminRunnersIdScheduling = os.patchAdminRunnersIdScheduling.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminSandboxSandboxIdRecover = os.postAdminSandboxSandboxIdRecover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminUsers = os.getAdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminUsers = os.postAdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminUsersIdRegenerateKeyPair = os.postAdminUsersIdRegenerateKeyPair.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminUsersId = os.getAdminUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminWebhooksOrganizationsOrganizationIdSend =
  os.postAdminWebhooksOrganizationsOrganizationIdSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts =
  os.getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminWebhooksStatus = os.getAdminWebhooksStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminWebhooksOrganizationsOrganizationIdInitialize =
  os.postAdminWebhooksOrganizationsOrganizationIdInitialize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminDockerRegistryIdSetDefault = os.postAdminDockerRegistryIdSetDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminSnapshotsCanCleanupImage = os.getAdminSnapshotsCanCleanupImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAdminSnapshotsIdGeneral = os.patchAdminSnapshotsIdGeneral.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminAudit = os.getAdminAudit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminOrganizationsOrganizationIdQuotaRegionId =
  os.postAdminOrganizationsOrganizationIdQuotaRegionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminOrganizationsOrganizationIdQuotaRegionId =
  os.patchAdminOrganizationsOrganizationIdQuotaRegionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass =
  os.getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass =
  os.deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
