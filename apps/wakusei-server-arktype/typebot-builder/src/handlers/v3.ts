import { os } from '@orpc/server'
import { type } from 'arktype'

export const postV3GenerateUploadUrl = os
  .route({
    method: 'POST',
    path: '/v3/generate-upload-url',
    tags: ['File upload'],
    summary: 'Generate upload URL',
    description: 'Used to upload anything from the client to S3 bucket',
  })
  .input(
    type({
      sessionId: 'string',
      blockId: 'string',
      fileName: 'string',
      'fileType?': 'string',
      'fileSize?': 'number',
    }),
  )
  .output(
    type({
      presignedUrl: 'string',
      formData: type({ '[string]': 'string' }),
      'fileType?': 'string',
      'maxFileSize?': 'number',
      fileUrl: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
