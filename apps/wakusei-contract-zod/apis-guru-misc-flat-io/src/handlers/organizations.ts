import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationsInvitations = os.getOrganizationsInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsInvitations = os.postOrganizationsInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsInvitationsInvitation =
  os.deleteOrganizationsInvitationsInvitation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsLtiCredentials = os.getOrganizationsLtiCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsLtiCredentials = os.postOrganizationsLtiCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsLtiCredentialsCredentials =
  os.deleteOrganizationsLtiCredentialsCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsUsers = os.getOrganizationsUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsUsers = os.postOrganizationsUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsUsersCount = os.getOrganizationsUsersCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrganizationsUsersUser = os.putOrganizationsUsersUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsUsersUser = os.deleteOrganizationsUsersUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
