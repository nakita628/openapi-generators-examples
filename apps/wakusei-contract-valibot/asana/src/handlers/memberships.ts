import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMemberships = os.getMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMemberships = os.postMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMembershipsMembershipGid = os.getMembershipsMembershipGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMembershipsMembershipGid = os.putMembershipsMembershipGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMembershipsMembershipGid = os.deleteMembershipsMembershipGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
