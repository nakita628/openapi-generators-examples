import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvitations = os.getInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitations = os.postInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvitationsCount = os.getInvitationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvitationsInvitationId = os.getInvitationsInvitationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInvitationsInvitationId = os.deleteInvitationsInvitationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchInvitationsInvitationId = os.patchInvitationsInvitationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInvitationsInvitationIdInvitedUser =
  os.getInvitationsInvitationIdInvitedUser.handler(async ({ input }) => { throw new Error('Not implemented') })
