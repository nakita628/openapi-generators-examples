import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCurrencies = os.getCurrencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCurrenciesId = os.getCurrenciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
