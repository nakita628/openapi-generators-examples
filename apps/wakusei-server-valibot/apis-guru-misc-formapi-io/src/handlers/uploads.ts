import { os } from '@orpc/server'
import * as v from 'valibot'

export const getUploadsPresign = os
  .route({
    method: 'GET',
    path: '/uploads/presign',
    tags: ['PDF'],
    summary: 'Get a presigned URL so that you can upload a file to our AWS S3 bucket',
    successDescription: 'presign URL generated',
  })
  .output(
    v.strictObject({
      fields: v.strictObject({
        key: v.string(),
        policy: v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-date': v.string(),
        'x-amz-signature': v.string(),
      }),
      headers: v.object({}),
      method: v.optional(v.literal('post')),
      url: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
