import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueryRangeCost = os.getQueryRangeCost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueryRangeCost = os.postQueryRangeCost.handler(async ({ input }) => { throw new Error('Not implemented') })
