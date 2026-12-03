import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPersonalizedOffers = os.postPersonalizedOffers.handler(async ({ input }) => { throw new Error('Not implemented') })
