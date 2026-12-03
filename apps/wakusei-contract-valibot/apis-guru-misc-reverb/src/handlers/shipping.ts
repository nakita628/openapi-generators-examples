import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShippingProviders = os.getShippingProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShippingRegions = os.getShippingRegions.handler(async ({ input }) => { throw new Error('Not implemented') })
