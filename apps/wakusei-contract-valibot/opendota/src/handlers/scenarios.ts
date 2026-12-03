import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScenariosItemTimings = os.getScenariosItemTimings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScenariosLaneRoles = os.getScenariosLaneRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScenariosMisc = os.getScenariosMisc.handler(async ({ input }) => { throw new Error('Not implemented') })
