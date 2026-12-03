import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeams = os.postTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsId = os.getTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsId = os.putTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsId = os.deleteTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsIdMemberships = os.getTeamsIdMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
