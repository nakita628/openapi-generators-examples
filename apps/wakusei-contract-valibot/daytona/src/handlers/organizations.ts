import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationsInvitations = os.getOrganizationsInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationsInvitationsCount = os.getOrganizationsInvitationsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsInvitationsInvitationIdAccept =
  os.postOrganizationsInvitationsInvitationIdAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsInvitationsInvitationIdDecline =
  os.postOrganizationsInvitationsInvitationIdDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizations = os.getOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizations = os.postOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationsOrganizationIdDefaultRegion =
  os.patchOrganizationsOrganizationIdDefaultRegion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationId = os.getOrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsOrganizationId = os.deleteOrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationsOrganizationIdUsage = os.getOrganizationsOrganizationIdUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOrganizationsOrganizationIdQuota =
  os.patchOrganizationsOrganizationIdQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationsOrganizationIdQuotaRegionId =
  os.patchOrganizationsOrganizationIdQuotaRegionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdLeave = os.postOrganizationsOrganizationIdLeave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsOrganizationIdSuspend =
  os.postOrganizationsOrganizationIdSuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdUnsuspend =
  os.postOrganizationsOrganizationIdUnsuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOtelConfigBySandboxAuthTokenAuthToken =
  os.getOrganizationsOtelConfigBySandboxAuthTokenAuthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdOtelConfig =
  os.getOrganizationsOrganizationIdOtelConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrganizationsOrganizationIdOtelConfig =
  os.putOrganizationsOrganizationIdOtelConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationsOrganizationIdOtelConfig =
  os.deleteOrganizationsOrganizationIdOtelConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress =
  os.postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putOrganizationsOrganizationIdExperimentalConfig =
  os.putOrganizationsOrganizationIdExperimentalConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdRoles = os.getOrganizationsOrganizationIdRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsOrganizationIdRoles = os.postOrganizationsOrganizationIdRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrganizationsOrganizationIdRolesRoleId =
  os.putOrganizationsOrganizationIdRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationsOrganizationIdRolesRoleId =
  os.deleteOrganizationsOrganizationIdRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdUsers = os.getOrganizationsOrganizationIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsOrganizationIdUsersUserIdAccess =
  os.postOrganizationsOrganizationIdUsersUserIdAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationsOrganizationIdUsersUserId =
  os.deleteOrganizationsOrganizationIdUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdInvitations =
  os.getOrganizationsOrganizationIdInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdInvitations =
  os.postOrganizationsOrganizationIdInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrganizationsOrganizationIdInvitationsInvitationId =
  os.putOrganizationsOrganizationIdInvitationsInvitationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdInvitationsInvitationIdCancel =
  os.postOrganizationsOrganizationIdInvitationsInvitationIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
