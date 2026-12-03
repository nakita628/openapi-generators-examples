import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTeamTeamIdJoin = os.postTeamTeamIdJoin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamTeamIdQuit = os.postTeamTeamIdQuit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamUpdates = os.getTeamUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamUpdatesTeamId = os.getTeamUpdatesTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamTeamIdPmAll = os.postTeamTeamIdPmAll.handler(async ({ input }) => { throw new Error('Not implemented') })
