import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postReviewsViewed = os.postReviewsViewed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReviewsDelete = os.postReviewsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
