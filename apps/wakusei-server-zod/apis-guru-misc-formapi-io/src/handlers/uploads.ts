import { os } from '@orpc/server'
import * as z from 'zod'

export const getUploadsPresign = os
  .route({
    method: 'GET',
    path: '/uploads/presign',
    tags: ['PDF'],
    summary: 'Get a presigned URL so that you can upload a file to our AWS S3 bucket',
    successDescription: 'presign URL generated',
  })
  .output(
    z.strictObject({
      fields: z.strictObject({
        key: z.string(),
        policy: z.string(),
        'x-amz-algorithm': z.string(),
        'x-amz-credential': z.string(),
        'x-amz-date': z.string(),
        'x-amz-signature': z.string(),
      }),
      headers: z.object({}),
      method: z.literal('post').exactOptional(),
      url: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
