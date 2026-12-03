import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInvitationDecline = os.postInvitationDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitationDelete = os.postInvitationDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvitationCount = os.getInvitationCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvitation = os.getInvitation.handler(async ({ input }) => { throw new Error('Not implemented') })
