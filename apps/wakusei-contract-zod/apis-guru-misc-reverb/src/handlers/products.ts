import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProductsReviewsId = os.getProductsReviewsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProductsReviewsId = os.putProductsReviewsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsSlugReviews = os.getProductsSlugReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProductsSlugReviews = os.postProductsSlugReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
