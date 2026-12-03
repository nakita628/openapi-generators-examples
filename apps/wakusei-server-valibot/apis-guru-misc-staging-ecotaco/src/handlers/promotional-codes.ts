import { os } from '@orpc/server'

export const getPromotionalCodes = os
  .route({
    method: 'GET',
    path: '/promotional_codes',
    tags: ['Promotional Codes'],
    summary: 'Get all promotional codes for user',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPromotionalCodes = os
  .route({
    method: 'POST',
    path: '/promotional_codes',
    tags: ['Promotional Codes'],
    summary: 'Add a promotional code',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
