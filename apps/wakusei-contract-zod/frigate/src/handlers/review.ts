import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReview = os.getReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewSummary = os.getReviewSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewActivityMotion = os.getReviewActivityMotion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewEventEventId = os.getReviewEventEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewReviewId = os.getReviewReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReviewReviewIdRegenerateDescription =
  os.putReviewReviewIdRegenerateDescription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReviewReviewIdViewed = os.deleteReviewReviewIdViewed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReviewSummarizeStartStartTsEndEndTs =
  os.postReviewSummarizeStartStartTsEndEndTs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewReviewIdClipMp4 = os.getReviewReviewIdClipMp4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewEventIdPreview = os.getReviewEventIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
