import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteFileResponseSchema, ListFilesResponseSchema, OpenAIFileSchema } from '../components'

export const getFiles = os
  .route({
    method: 'GET',
    path: '/files',
    tags: ['OpenAI'],
    summary: "Returns a list of files that belong to the user's organization.",
  })
  .output(ListFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles = os
  .route({
    method: 'POST',
    path: '/files',
    tags: ['OpenAI'],
    summary:
      'Upload a file that contains document(s) to be used across various endpoints/features. Currently, the size of all the files uploaded by one organization can be up to 1 GB. Please contact us if you need to increase the storage limit.\n',
  })
  .output(OpenAIFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileId = os
  .route({
    method: 'GET',
    path: '/files/{file_id}',
    tags: ['OpenAI'],
    summary: 'Returns information about a specific file.',
  })
  .input(type({ file_id: type('string') }))
  .output(OpenAIFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileId = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}',
    tags: ['OpenAI'],
    summary: 'Delete a file.',
  })
  .input(type({ file_id: type('string') }))
  .output(DeleteFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdContent = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/content',
    tags: ['OpenAI'],
    summary: 'Returns the contents of the specified file',
  })
  .input(type({ file_id: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
