import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationsOrgId = os.getOrganizationsOrgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrgIdApiKeys = os.getOrganizationsOrgIdApiKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsOrgIdApiKeys = os.postOrganizationsOrgIdApiKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsOrgIdApiKeysKeyId = os.deleteOrganizationsOrgIdApiKeysKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationsOrgIdMembers = os.getOrganizationsOrgIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationsOrgIdMembersMemberId = os.getOrganizationsOrgIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsOrgIdMembersMemberId =
  os.deleteOrganizationsOrgIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationsOrgIdMembersMemberId =
  os.patchOrganizationsOrgIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrgIdInvitations = os.getOrganizationsOrgIdInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsOrgIdInvitations = os.postOrganizationsOrgIdInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints =
  os.getOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId =
  os.getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId =
  os.postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId =
  os.deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
