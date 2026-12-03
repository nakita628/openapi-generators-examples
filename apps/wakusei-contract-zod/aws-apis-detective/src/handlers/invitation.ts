import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putInvitation = os.putInvitation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitationRemoval = os.postInvitationRemoval.handler(async ({ input }) => { throw new Error('Not implemented') })
