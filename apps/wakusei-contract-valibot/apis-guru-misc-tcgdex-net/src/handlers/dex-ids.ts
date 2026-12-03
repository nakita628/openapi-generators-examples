import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDexIds = os.getDexIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDexIdsDexId = os.getDexIdsDexId.handler(async ({ input }) => { throw new Error('Not implemented') })
