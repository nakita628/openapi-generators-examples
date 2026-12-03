import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamMembershipsTeamMembershipGid = os.getTeamMembershipsTeamMembershipGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamMemberships = os.getTeamMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
