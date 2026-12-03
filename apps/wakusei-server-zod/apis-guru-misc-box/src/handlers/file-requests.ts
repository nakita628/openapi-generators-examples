import { os } from '@orpc/server'
import * as z from 'zod'
import { FileRequestSchema } from '../components'

export const getFileRequestsFileRequestId = os
  .route({
    method: 'GET',
    path: '/file_requests/{file_request_id}',
    tags: ['File requests'],
    summary: 'Get file request',
    description: 'Retrieves the information about a file request.',
    successDescription: 'Returns a file request object.',
  })
  .input(z.object({ file_request_id: z.string() }))
  .output(FileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFileRequestsFileRequestId = os
  .route({
    method: 'PUT',
    path: '/file_requests/{file_request_id}',
    tags: ['File requests'],
    summary: 'Update file request',
    description:
      'Updates a file request. This can be used to activate or\ndeactivate a file request.',
    successDescription: 'Returns the updated file request object.',
  })
  .input(
    z.object({
      file_request_id: z.string(),
      description: z
        .string()
        .meta({
          description:
            'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
          examples: ['Please upload required documents'],
        })
        .exactOptional(),
      expires_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
          examples: ['2020-09-28T10:53:43-08:00'],
        })
        .exactOptional(),
      is_description_required: z
        .boolean()
        .meta({
          description:
            'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
          examples: [true],
        })
        .exactOptional(),
      is_email_required: z
        .boolean()
        .meta({
          description:
            'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
          examples: [true],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({
          description:
            'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
          examples: ['active'],
        })
        .exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
          examples: ['Please upload required documents'],
        })
        .exactOptional(),
    }),
  )
  .output(FileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileRequestsFileRequestId = os
  .route({
    method: 'DELETE',
    path: '/file_requests/{file_request_id}',
    tags: ['File requests'],
    summary: 'Delete file request',
    description: 'Deletes a file request permanently.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the file request has been successfully\ndeleted.',
  })
  .input(z.object({ file_request_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileRequestsFileRequestIdCopy = os
  .route({
    method: 'POST',
    path: '/file_requests/{file_request_id}/copy',
    tags: ['File requests'],
    summary: 'Copy file request',
    description:
      'Copies an existing file request that is already present on one folder,\nand applies it to another folder.',
    successDescription: 'Returns updated file request object.',
  })
  .input(z.object({ file_request_id: z.string() }))
  .output(FileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
