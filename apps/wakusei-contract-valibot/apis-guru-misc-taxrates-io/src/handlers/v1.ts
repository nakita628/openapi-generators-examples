import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1TaxCountrycode = os.getV1TaxCountrycode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TaxIp = os.getV1TaxIp.handler(async ({ input }) => { throw new Error('Not implemented') })
