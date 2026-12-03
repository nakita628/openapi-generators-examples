import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvitations = os.getInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvitationsId = os.getInvitationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInvitationsId = os.putInvitationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInvitationsId = os.deleteInvitationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
