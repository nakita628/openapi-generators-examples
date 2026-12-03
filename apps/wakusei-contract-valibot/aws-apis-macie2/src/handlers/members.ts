import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMembers = os.getMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMembers = os.postMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMembersId = os.getMembersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMembersId = os.deleteMembersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMembersDisassociateId = os.postMembersDisassociateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
