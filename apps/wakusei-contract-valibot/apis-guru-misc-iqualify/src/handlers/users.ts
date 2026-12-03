import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersAllProgress = os.getUsersAllProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserEmail = os.getUsersUserEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserEmail = os.patchUsersUserEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserEmailBadges = os.getUsersUserEmailBadges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserEmailInviteEmail = os.postUsersUserEmailInviteEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserEmailOfferings = os.getUsersUserEmailOfferings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserEmailOfferings = os.postUsersUserEmailOfferings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserEmailOfferingsOfferingIdProgress =
  os.getUsersUserEmailOfferingsOfferingIdProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserEmailPermissionsPermissionName =
  os.postUsersUserEmailPermissionsPermissionName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserEmailProgress = os.getUsersUserEmailProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsersUserEmailSuspend = os.putUsersUserEmailSuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserEmailTransfer = os.patchUsersUserEmailTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
