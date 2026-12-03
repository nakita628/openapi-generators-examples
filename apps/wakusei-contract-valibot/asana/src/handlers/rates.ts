import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRates = os.getRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRates = os.postRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRatesRateGid = os.getRatesRateGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRatesRateGid = os.putRatesRateGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRatesRateGid = os.deleteRatesRateGid.handler(async ({ input }) => { throw new Error('Not implemented') })
