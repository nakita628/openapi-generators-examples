import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShareInvitations = os.getShareInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchShareInvitationsShareInvitationId =
  os.patchShareInvitationsShareInvitationId.handler(async ({ input }) => { throw new Error('Not implemented') })
