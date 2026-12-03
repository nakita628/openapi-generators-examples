import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProduct = os.getProduct.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductPhotos = os.getProductPhotos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductReviews = os.getProductReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
