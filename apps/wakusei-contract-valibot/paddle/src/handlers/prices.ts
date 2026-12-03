import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrices = os.getPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrices = os.postPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPricesPriceId = os.getPricesPriceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPricesPriceId = os.patchPricesPriceId.handler(async ({ input }) => { throw new Error('Not implemented') })
