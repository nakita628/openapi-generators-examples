import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDashboardCharts = os.getDashboardCharts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardCounts = os.getDashboardCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
