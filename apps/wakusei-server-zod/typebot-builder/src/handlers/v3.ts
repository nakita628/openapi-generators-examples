import { os } from '@orpc/server'
import * as z from 'zod'

export const postV3GenerateUploadUrl = os
  .route({
    method: 'POST',
    path: '/v3/generate-upload-url',
    tags: ['File upload'],
    summary: 'Generate upload URL',
    description: 'Used to upload anything from the client to S3 bucket',
  })
  .input(
    z.object({
      sessionId: z.string(),
      blockId: z.string(),
      fileName: z.string(),
      fileType: z.string().exactOptional(),
      fileSize: z.number().exactOptional(),
    }),
  )
  .output(
    z.object({
      presignedUrl: z.string(),
      formData: z.record(z.string(), z.string()),
      fileType: z.string().exactOptional(),
      maxFileSize: z.number().exactOptional(),
      fileUrl: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
