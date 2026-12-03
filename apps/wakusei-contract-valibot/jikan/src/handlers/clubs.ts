import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClubsId = os.getClubsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClubsIdMembers = os.getClubsIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClubsIdStaff = os.getClubsIdStaff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClubsIdRelations = os.getClubsIdRelations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClubs = os.getClubs.handler(async ({ input }) => { throw new Error('Not implemented') })
