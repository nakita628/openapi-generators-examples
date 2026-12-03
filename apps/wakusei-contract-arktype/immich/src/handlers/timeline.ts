import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimelineBucket = os.getTimelineBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimelineBuckets = os.getTimelineBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
