import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsageStatistics = os.postUsageStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsage = os.getUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
