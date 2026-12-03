import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeedbackCodeReviewArnRecommendationId =
  os.getFeedbackCodeReviewArnRecommendationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeedbackCodeReviewArnRecommendationFeedback =
  os.getFeedbackCodeReviewArnRecommendationFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFeedback = os.putFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
