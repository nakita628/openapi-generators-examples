import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDraftPicks = os.getDraftPicks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDraftPositions = os.getDraftPositions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDraftTeams = os.getDraftTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
