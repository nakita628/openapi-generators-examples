import { os } from '@orpc/server'
import * as v from 'valibot'

export const postV3GenerateUploadUrl = os
  .route({
    method: 'POST',
    path: '/v3/generate-upload-url',
    tags: ['File upload'],
    summary: 'Generate upload URL',
    description: 'Used to upload anything from the client to S3 bucket',
  })
  .input(
    v.object({
      sessionId: v.string(),
      blockId: v.string(),
      fileName: v.string(),
      fileType: v.optional(v.string()),
      fileSize: v.optional(v.number()),
    }),
  )
  .output(
    v.object({
      presignedUrl: v.string(),
      formData: v.record(v.string(), v.string()),
      fileType: v.optional(v.string()),
      maxFileSize: v.optional(v.number()),
      fileUrl: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
