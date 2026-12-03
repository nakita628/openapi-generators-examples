import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaxes = os.getTaxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTaxes = os.postTaxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaxesCode = os.getTaxesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTaxesCode = os.putTaxesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTaxesCode = os.deleteTaxesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
