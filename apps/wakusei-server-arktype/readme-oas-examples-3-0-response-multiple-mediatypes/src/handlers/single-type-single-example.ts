import { os } from '@orpc/server'

export const getSingleTypeSingleExample = os
  .route({
    method: 'GET',
    path: '/single-type-single-example',
    summary: 'Single media type with a single example',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
