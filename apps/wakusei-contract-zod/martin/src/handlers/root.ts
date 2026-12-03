import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSourceIds = os.getSourceIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSourceIdsZXY = os.getSourceIdsZXY.handler(async ({ input }) => { throw new Error('Not implemented') })
