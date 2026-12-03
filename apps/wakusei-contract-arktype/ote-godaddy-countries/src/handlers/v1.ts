import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Countries = os.getV1Countries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CountriesCountryKey = os.getV1CountriesCountryKey.handler(async ({ input }) => { throw new Error('Not implemented') })
