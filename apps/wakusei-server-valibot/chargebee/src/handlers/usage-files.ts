import { os } from '@orpc/server'
import * as v from 'valibot'
import { UsageFileSchema } from '../components'

export const getUsageFilesUsageFileIdProcessingStatus = os
  .route({
    method: 'GET',
    path: '/usage_files/{usage-file-id}/processing_status',
    tags: ['usage_files'],
    summary: 'Retrieve file processing status',
    description:
      'Use this endpoint to get the current status and details of a usage events file.\n',
  })
  .input(v.object({ 'usage-file-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        usage_file: v.pipe(
          UsageFileSchema,
          v.description('Resource object representing usage_file\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsageFilesUploadUrl = os
  .route({
    method: 'POST',
    path: '/usage_files/upload_url',
    tags: ['usage_files'],
    summary: 'Retrieve usage file upload URL',
    description:
      'This endpoint returns an upload URL for uploading usage events files, allowing you to upload files in supported formats. The file is processed asynchronously, and its status can be tracked using the [retrieve_file_processing_status](/docs/api/usage_files/get-uploaded-file-processing-status) endpoint.  \nBefore uploading, review the following guidelines and constraints:\n\n* [Best practices](/docs/api/usage_files)\n* [File upload constraints](/docs/api/usage_files#file_upload_constraints)\n* [File field constraints](/docs/api/usage_files)\n* [Handling errors](/docs/api/usage_files)\n',
  })
  .output(
    v.pipe(
      v.object({
        usage_file: v.pipe(
          UsageFileSchema,
          v.description('Resource object representing usage_file\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
