import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportsEvents = os.getReportsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsRoute = os.getReportsRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsStops = os.getReportsStops.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsSummary = os.getReportsSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsTrips = os.getReportsTrips.handler(async ({ input }) => { throw new Error('Not implemented') })
