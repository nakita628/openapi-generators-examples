import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecruitingGroups = os.getRecruitingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecruitingPlayers = os.getRecruitingPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecruitingTeams = os.getRecruitingTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
