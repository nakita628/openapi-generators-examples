import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBrands = os.getBrands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrandsId = os.getBrandsId.handler(async ({ input }) => { throw new Error('Not implemented') })
