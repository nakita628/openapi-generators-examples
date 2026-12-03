import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postReview = os.postReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewReviewId = os.getReviewReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReviewReviewId = os.deleteReviewReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReviewReviewId = os.patchReviewReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
