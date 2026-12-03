import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ ids: z.string() }))
  .output(z.array(ReviewSegmentResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
