import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamMemberships = os.getTeamMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamMemberships = os.postTeamMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamMembershipsId = os.putTeamMembershipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamMembershipsId = os.deleteTeamMembershipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
