import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationsOrgIdGroups = os.getOrganizationsOrgIdGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsOrgIdGroups = os.postOrganizationsOrgIdGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationsOrgIdGroupsGroupId = os.getOrganizationsOrgIdGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsOrgIdGroupsGroupId =
  os.deleteOrganizationsOrgIdGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrgIdUsageExportJob = os.postOrganizationsOrgIdUsageExportJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationsOrgIdUsageExportJobUsageExportJobId =
  os.getOrganizationsOrgIdUsageExportJobUsageExportJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
