import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGroupMemberships = os.postGroupMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupMembershipsGroupMembershipId = os.getGroupMembershipsGroupMembershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putGroupMembershipsGroupMembershipId = os.putGroupMembershipsGroupMembershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteGroupMembershipsGroupMembershipId =
  os.deleteGroupMembershipsGroupMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
