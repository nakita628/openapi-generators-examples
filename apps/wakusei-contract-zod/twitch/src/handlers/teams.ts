import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamsChannel = os.getTeamsChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
