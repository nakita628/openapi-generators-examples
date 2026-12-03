import { os } from '@orpc/server'

export const postConvertImage = os
  .route({
    method: 'POST',
    path: '/ConvertImage',
    tags: ['Files'],
    summary: 'Files - Convert Image',
    description: 'Convert an image from one format to another',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
