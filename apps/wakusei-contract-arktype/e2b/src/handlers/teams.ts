import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamsTeamIDMetrics = os.getTeamsTeamIDMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIDMetricsMax = os.getTeamsTeamIDMetricsMax.handler(async ({ input }) => { throw new Error('Not implemented') })
