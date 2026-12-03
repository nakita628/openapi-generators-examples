import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postStatistics1Counts = os.postStatistics1Counts.handler(async ({ input }) => { throw new Error('Not implemented') })
