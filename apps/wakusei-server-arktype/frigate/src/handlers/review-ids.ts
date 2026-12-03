import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReviewSegmentResponseSchema } from '../components'

export const getReviewIds = os
  .route({
    method: 'GET',
    path: '/review_ids',
    tags: ['Review'],
    summary: 'Review Ids',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(type({ ids: type('string') }))
  .output(type(ReviewSegmentResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
