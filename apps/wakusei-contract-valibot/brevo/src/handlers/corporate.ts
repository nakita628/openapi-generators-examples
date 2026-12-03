import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCorporateGroup = os.postCorporateGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCorporateGroupUnlinkGroupIdSubAccounts =
  os.putCorporateGroupUnlinkGroupIdSubAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporateGroupId = os.getCorporateGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCorporateGroupId = os.putCorporateGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCorporateGroupId = os.deleteCorporateGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporateGroups = os.getCorporateGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporateInvitedUsers = os.getCorporateInvitedUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporateIp = os.getCorporateIp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporateMasterAccount = os.getCorporateMasterAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCorporateSsoToken = os.postCorporateSsoToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporateSubAccount = os.getCorporateSubAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCorporateSubAccount = os.postCorporateSubAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCorporateSubAccountIpAssociate = os.postCorporateSubAccountIpAssociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCorporateSubAccountIpDissociate = os.putCorporateSubAccountIpDissociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCorporateSubAccountKey = os.postCorporateSubAccountKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCorporateSubAccountSsoToken = os.postCorporateSubAccountSsoToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCorporateSubAccountId = os.getCorporateSubAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCorporateSubAccountId = os.deleteCorporateSubAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCorporateSubAccountIdApplicationsToggle =
  os.putCorporateSubAccountIdApplicationsToggle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCorporateSubAccountIdPlan = os.putCorporateSubAccountIdPlan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCorporateSubAccountsPlan = os.putCorporateSubAccountsPlan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCorporateUserInvitationSend = os.postCorporateUserInvitationSend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCorporateUserInvitationActionEmail =
  os.putCorporateUserInvitationActionEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCorporateUserRevokeEmail = os.deleteCorporateUserRevokeEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCorporateUserEmailPermissions = os.getCorporateUserEmailPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCorporateUserEmailPermissions = os.putCorporateUserEmailPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
