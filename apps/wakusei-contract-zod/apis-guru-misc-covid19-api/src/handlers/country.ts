import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCountry = os.getCountry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCountryAll = os.getCountryAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCountryCode = os.getCountryCode.handler(async ({ input }) => { throw new Error('Not implemented') })
