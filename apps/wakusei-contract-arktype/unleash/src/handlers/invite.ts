import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInviteTokenValidate = os.getInviteTokenValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInviteTokenSignup = os.postInviteTokenSignup.handler(async ({ input }) => { throw new Error('Not implemented') })
