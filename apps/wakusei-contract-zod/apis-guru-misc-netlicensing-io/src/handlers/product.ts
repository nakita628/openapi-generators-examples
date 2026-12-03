import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProduct = os.getProduct.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProduct = os.postProduct.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductProductNumber = os.getProductProductNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProductProductNumber = os.postProductProductNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProductProductNumber = os.deleteProductProductNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
