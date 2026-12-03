import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrailers = os.getTrailers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrailersItemIdSimilar = os.getTrailersItemIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
