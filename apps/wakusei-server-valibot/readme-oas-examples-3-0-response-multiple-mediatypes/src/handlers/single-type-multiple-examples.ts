import { os } from '@orpc/server'

export const getSingleTypeMultipleExamples = os
  .route({
    method: 'GET',
    path: '/single-type-multiple-examples',
    summary: 'Single media type with multiple examples',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
