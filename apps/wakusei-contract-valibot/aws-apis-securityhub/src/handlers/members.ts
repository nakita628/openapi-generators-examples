import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMembers = os.getMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMembers = os.postMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMembersDelete = os.postMembersDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMembersDisassociate = os.postMembersDisassociate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMembersGet = os.postMembersGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMembersInvite = os.postMembersInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
