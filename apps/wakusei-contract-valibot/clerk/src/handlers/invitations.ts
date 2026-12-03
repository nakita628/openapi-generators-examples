import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvitations = os.getInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitations = os.postInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitationsBulk = os.postInvitationsBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInvitationsInvitationId = os.deleteInvitationsInvitationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvitationsInvitationIdRevoke = os.postInvitationsInvitationIdRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
