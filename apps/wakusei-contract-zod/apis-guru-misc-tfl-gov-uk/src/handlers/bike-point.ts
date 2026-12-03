import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBikePoint = os.getBikePoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBikePointSearch = os.getBikePointSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBikePointId = os.getBikePointId.handler(async ({ input }) => { throw new Error('Not implemented') })
