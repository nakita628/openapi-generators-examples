import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSosBucketPresignedUrl = os
  .route({
    method: 'GET',
    path: '/sos/{bucket}/presigned-url',
    tags: ['sos'],
    summary: 'Retrieve Presigned Download URL for SOS object',
    description: 'Generates Presigned Download URL for SOS object',
    successDescription: '200',
  })
  .input(type({ bucket: type('string'), 'key?': type('string') }))
  .output(type({ 'url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
