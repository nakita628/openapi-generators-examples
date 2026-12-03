import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSosBucketPresignedUrl = os
  .route({
    method: 'GET',
    path: '/sos/{bucket}/presigned-url',
    tags: ['sos'],
    summary: 'Retrieve Presigned Download URL for SOS object',
    description: 'Generates Presigned Download URL for SOS object',
    successDescription: '200',
  })
  .input(v.object({ bucket: v.string(), key: v.optional(v.string()) }))
  .output(v.partial(v.object({ url: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
