import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReviews = os.getReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReviews = os.postReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewsId = os.getReviewsId.handler(async ({ input }) => { throw new Error('Not implemented') })
