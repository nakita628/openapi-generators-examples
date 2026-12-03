import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueryCost = os.getQueryCost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueryCost = os.postQueryCost.handler(async ({ input }) => { throw new Error('Not implemented') })
