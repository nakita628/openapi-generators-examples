import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCardInvitations = os.getCardInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardInvitations = os.postCardInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardInvitationsCardInvitationId = os.getCardInvitationsCardInvitationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCardInvitationsCardInvitationId = os.patchCardInvitationsCardInvitationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCardInvitationsCardInvitationIdCancel =
  os.postCardInvitationsCardInvitationIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
