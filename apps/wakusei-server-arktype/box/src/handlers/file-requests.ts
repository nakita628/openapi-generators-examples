import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ file_request_id: type('string') }))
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
    type({
      file_request_id: type('string'),
      'title?': type('string').describe(
        'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
      ),
      'description?': type('string').describe(
        'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
      ),
      'status?': type("'active' | 'inactive'").describe(
        'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
      ),
      'is_email_required?': type('boolean').describe(
        'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
      ),
      'is_description_required?': type('boolean').describe(
        'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
      ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
      ),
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
  .input(type({ file_request_id: type('string') }))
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
  .input(type({ file_request_id: type('string') }))
  .output(FileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
