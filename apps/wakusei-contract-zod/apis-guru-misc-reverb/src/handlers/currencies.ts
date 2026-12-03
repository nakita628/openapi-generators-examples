import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCurrenciesDisplay = os.getCurrenciesDisplay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCurrenciesListing = os.getCurrenciesListing.handler(async ({ input }) => { throw new Error('Not implemented') })
