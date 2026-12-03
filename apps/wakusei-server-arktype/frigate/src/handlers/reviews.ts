import { os } from '@orpc/server'
import { GenericResponseSchema, ReviewModifyMultipleBodySchema } from '../components'

export const postReviewsViewed = os
  .route({
    method: 'POST',
    path: '/reviews/viewed',
    tags: ['Review'],
    summary: 'Set Multiple Reviewed',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(ReviewModifyMultipleBodySchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReviewsDelete = os
  .route({
    method: 'POST',
    path: '/reviews/delete',
    tags: ['Review'],
    summary: 'Delete Reviews',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .input(ReviewModifyMultipleBodySchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
