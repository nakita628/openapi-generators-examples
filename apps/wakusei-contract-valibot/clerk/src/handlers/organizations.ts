import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizations = os.getOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizations = os.postOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationId = os.getOrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsOrganizationId = os.deleteOrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOrganizationsOrganizationId = os.patchOrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrganizationsOrganizationIdMetadata =
  os.putOrganizationsOrganizationIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationsOrganizationIdMetadata =
  os.patchOrganizationsOrganizationIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrganizationsOrganizationIdLogo = os.putOrganizationsOrganizationIdLogo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrganizationsOrganizationIdLogo =
  os.deleteOrganizationsOrganizationIdLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdBillingSubscription =
  os.getOrganizationsOrganizationIdBillingSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdBillingCredits =
  os.getOrganizationsOrganizationIdBillingCredits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdBillingCredits =
  os.postOrganizationsOrganizationIdBillingCredits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdInvitations =
  os.getOrganizationsOrganizationIdInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdInvitations =
  os.postOrganizationsOrganizationIdInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdInvitationsBulk =
  os.postOrganizationsOrganizationIdInvitationsBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdInvitationsPending =
  os.getOrganizationsOrganizationIdInvitationsPending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdInvitationsInvitationId =
  os.getOrganizationsOrganizationIdInvitationsInvitationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdInvitationsInvitationIdRevoke =
  os.postOrganizationsOrganizationIdInvitationsInvitationIdRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdMemberships =
  os.getOrganizationsOrganizationIdMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdMemberships =
  os.postOrganizationsOrganizationIdMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationsOrganizationIdMembershipsUserId =
  os.deleteOrganizationsOrganizationIdMembershipsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationsOrganizationIdMembershipsUserId =
  os.patchOrganizationsOrganizationIdMembershipsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationsOrganizationIdMembershipsUserIdMetadata =
  os.patchOrganizationsOrganizationIdMembershipsUserIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationIdDomains =
  os.getOrganizationsOrganizationIdDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdDomains =
  os.postOrganizationsOrganizationIdDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationsOrganizationIdDomainsDomainId =
  os.deleteOrganizationsOrganizationIdDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationsOrganizationIdDomainsDomainId =
  os.patchOrganizationsOrganizationIdDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership =
  os.postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership.handler(async ({ input }) => { throw new Error('Not implemented') })
