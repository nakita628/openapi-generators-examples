import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdminUsersAdd = os.postAdminUsersAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminUsersEditUserId = os.putAdminUsersEditUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminUsersDeleteUserId = os.deleteAdminUsersDeleteUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminUsers = os.getAdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersViewUserId = os.getAdminUsersViewUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminOrganisationsAdd = os.postAdminOrganisationsAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminOrganisationsEditOrganisationId =
  os.putAdminOrganisationsEditOrganisationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminOrganisationsDeleteOrganisationId =
  os.deleteAdminOrganisationsDeleteOrganisationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminLogs = os.postAdminLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
