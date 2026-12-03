import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnterprisesId = os.getEnterprisesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdAuditlog = os.getEnterprisesIdAuditlog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdAdmins = os.getEnterprisesIdAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdSignupUrl = os.getEnterprisesIdSignupUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnterprisesIdMembersQuery = os.getEnterprisesIdMembersQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnterprisesIdMembers = os.getEnterprisesIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdMembersIdMember = os.getEnterprisesIdMembersIdMember.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnterprisesIdTransferrableOrganizationIdOrganization =
  os.getEnterprisesIdTransferrableOrganizationIdOrganization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdTransferrableBulkIdOrganizations =
  os.getEnterprisesIdTransferrableBulkIdOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEnterprisesIdEnterpriseJoinRequestBulk =
  os.putEnterprisesIdEnterpriseJoinRequestBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdClaimableOrganizations =
  os.getEnterprisesIdClaimableOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdPendingOrganizations = os.getEnterprisesIdPendingOrganizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEnterprisesIdTokens = os.postEnterprisesIdTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdOrganizations = os.getEnterprisesIdOrganizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEnterprisesIdOrganizations = os.putEnterprisesIdOrganizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEnterprisesIdMembersIdMemberLicensed =
  os.putEnterprisesIdMembersIdMemberLicensed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEnterprisesIdMembersIdMemberDeactivated =
  os.putEnterprisesIdMembersIdMemberDeactivated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEnterprisesIdAdminsIdMember = os.putEnterprisesIdAdminsIdMember.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEnterprisesIdAdminsIdMember = os.deleteEnterprisesIdAdminsIdMember.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEnterprisesIdOrganizationsIdOrg =
  os.deleteEnterprisesIdOrganizationsIdOrg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterprisesIdOrganizationsBulkIdOrganizations =
  os.getEnterprisesIdOrganizationsBulkIdOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
