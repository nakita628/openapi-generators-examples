import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHealthReady = os.getHealthReady.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHealthVendors = os.getHealthVendors.handler(async ({ input }) => { throw new Error('Not implemented') })
