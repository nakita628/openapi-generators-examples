import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSharingGroupsAdd = os.postSharingGroupsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharingGroupsEditSharingGroupId = os.postSharingGroupsEditSharingGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSharingGroupsDeleteSharingGroupId =
  os.deleteSharingGroupsDeleteSharingGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharingGroups = os.getSharingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharingGroupsViewSharingGroupId = os.getSharingGroupsViewSharingGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSharingGroupsAddOrgSharingGroupIdOrganisationId =
  os.postSharingGroupsAddOrgSharingGroupIdOrganisationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharingGroupsRemoveOrgSharingGroupIdOrganisationId =
  os.postSharingGroupsRemoveOrgSharingGroupIdOrganisationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharingGroupsAddServerSharingGroupIdServerId =
  os.postSharingGroupsAddServerSharingGroupIdServerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharingGroupsRemoveServerSharingGroupServerIdServerId =
  os.postSharingGroupsRemoveServerSharingGroupServerIdServerId.handler(async ({ input }) => { throw new Error('Not implemented') })
