import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3TaxRates = os.getV3TaxRates.handler(async ({ input }) => { throw new Error('Not implemented') })
