import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrganization = os.postOrganization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationOrgSlugOrId = os.getOrganizationOrgSlugOrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationOrgSlugOrId = os.deleteOrganizationOrgSlugOrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationOrgSlugOrIdProject = os.postOrganizationOrgSlugOrIdProject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationOrgSlugOrIdUrlOrbAllowList =
  os.getOrganizationOrgSlugOrIdUrlOrbAllowList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationOrgSlugOrIdUrlOrbAllowList =
  os.postOrganizationOrgSlugOrIdUrlOrbAllowList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId =
  os.deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId.handler(async ({ input }) => { throw new Error('Not implemented') })
