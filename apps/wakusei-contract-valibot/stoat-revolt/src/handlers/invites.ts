import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvitesTarget = os.getInvitesTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitesTarget = os.postInvitesTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInvitesTarget = os.deleteInvitesTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
