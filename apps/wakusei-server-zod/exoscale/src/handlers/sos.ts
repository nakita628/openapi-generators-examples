import { os } from '@orpc/server'
import * as z from 'zod'

export const getSosBucketPresignedUrl = os
  .route({
    method: 'GET',
    path: '/sos/{bucket}/presigned-url',
    tags: ['sos'],
    summary: 'Retrieve Presigned Download URL for SOS object',
    description: 'Generates Presigned Download URL for SOS object',
    successDescription: '200',
  })
  .input(z.object({ bucket: z.string(), key: z.string().exactOptional() }))
  .output(z.object({ url: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
