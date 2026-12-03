import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileSchema } from '../components'

export const getFile = os
  .route({ method: 'GET', path: '/file', tags: ['Files'], summary: 'List Files' })
  .input(type({ 'purpose?': type("'assistant' | 'composer-attachment' | 'knowledge-base-v2'") }))
  .output(type(FileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFile = os
  .route({
    method: 'POST',
    path: '/file',
    tags: ['Files'],
    summary: 'Upload File',
    successStatus: 201,
    successDescription: 'File uploaded successfully',
  })
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileId = os
  .route({ method: 'GET', path: '/file/{id}', tags: ['Files'], summary: 'Get File' })
  .input(type({ id: type('string.uuid') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileId = os
  .route({ method: 'DELETE', path: '/file/{id}', tags: ['Files'], summary: 'Delete File' })
  .input(type({ id: type('string.uuid') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileId = os
  .route({ method: 'PATCH', path: '/file/{id}', tags: ['Files'], summary: 'Update File' })
  .input(
    type({
      id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('This is the name of the file. This is just for your own reference.'),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
