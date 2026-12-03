import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserGetAvailableThemes = os.getUserGetAvailableThemes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserGetBungieNetUserByIdId = os.getUserGetBungieNetUserByIdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserGetCredentialTypesForTargetAccountMembershipId =
  os.getUserGetCredentialTypesForTargetAccountMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserGetMembershipFromHardLinkedCredentialCrTypeCredential =
  os.getUserGetMembershipFromHardLinkedCredentialCrTypeCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserGetMembershipsByIdMembershipIdMembershipType =
  os.getUserGetMembershipsByIdMembershipIdMembershipType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserGetMembershipsForCurrentUser = os.getUserGetMembershipsForCurrentUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserGetSanitizedPlatformDisplayNamesMembershipId =
  os.getUserGetSanitizedPlatformDisplayNamesMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserSearchGlobalNamePage = os.postUserSearchGlobalNamePage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserSearchPrefixDisplayNamePrefixPage =
  os.getUserSearchPrefixDisplayNamePrefixPage.handler(async ({ input }) => { throw new Error('Not implemented') })
