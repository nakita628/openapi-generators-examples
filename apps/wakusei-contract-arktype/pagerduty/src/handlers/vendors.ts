import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVendors = os.getVendors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVendorsId = os.getVendorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
