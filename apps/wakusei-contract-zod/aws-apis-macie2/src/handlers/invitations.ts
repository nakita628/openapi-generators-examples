import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInvitationsAccept = os.postInvitationsAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvitations = os.getInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitations = os.postInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitationsDecline = os.postInvitationsDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitationsDelete = os.postInvitationsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvitationsCount = os.getInvitationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
