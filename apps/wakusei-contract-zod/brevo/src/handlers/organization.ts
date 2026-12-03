import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationActivities = os.getOrganizationActivities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationInvitedUsers = os.getOrganizationInvitedUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrganizationUserInvitationRevokeEmail =
  os.putOrganizationUserInvitationRevokeEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationUserInvitationSend = os.postOrganizationUserInvitationSend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrganizationUserInvitationActionEmail =
  os.putOrganizationUserInvitationActionEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationUserUpdatePermissions =
  os.postOrganizationUserUpdatePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationUserEmailPermissions = os.getOrganizationUserEmailPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
