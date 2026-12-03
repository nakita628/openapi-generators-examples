import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserInvitesUserInviteId = os.getUserInvitesUserInviteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserInvitesUserInviteId = os.deleteUserInvitesUserInviteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserInvitesUserInviteIdResend = os.postUserInvitesUserInviteIdResend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
