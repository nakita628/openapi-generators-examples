import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUploadsPresign = os
  .route({
    method: 'GET',
    path: '/uploads/presign',
    tags: ['PDF'],
    summary: 'Get a presigned URL so that you can upload a file to our AWS S3 bucket',
    successDescription: 'presign URL generated',
  })
  .output(
    type({
      fields: type({
        key: 'string',
        policy: 'string',
        'x-amz-algorithm': 'string',
        'x-amz-credential': 'string',
        'x-amz-date': 'string',
        'x-amz-signature': 'string',
        '+': 'reject',
      }),
      headers: type({}),
      'method?': "'post'",
      url: 'string',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
