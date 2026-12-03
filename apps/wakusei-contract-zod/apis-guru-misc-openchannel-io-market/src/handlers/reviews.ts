import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReviews = os.getReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReviews = os.postReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewsReviewId = os.getReviewsReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReviewsReviewId = os.postReviewsReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReviewsReviewId = os.deleteReviewsReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReviewsReviewId = os.patchReviewsReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
