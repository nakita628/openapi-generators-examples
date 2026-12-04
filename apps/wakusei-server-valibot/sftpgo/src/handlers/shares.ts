import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiResponseSchema, DirEntrySchema } from '../components'

export const getSharesId = os
  .route({
    method: 'GET',
    path: '/shares/{id}',
    tags: ['public shares'],
    summary: 'Download shared files and folders as a single zip file',
    description:
      'A zip file, containing the shared files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip. The share must be defined with the read scope and the associated user must have list and download permissions',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      compress: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesId = os
  .route({
    method: 'POST',
    path: '/shares/{id}',
    tags: ['public shares'],
    summary: 'Upload one or more files to the shared path',
    description:
      'The share must be defined with the write scope and the associated user must have the upload permission',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesIdFiles = os
  .route({
    method: 'GET',
    path: '/shares/{id}/files',
    tags: ['public shares'],
    summary: 'Download a single file',
    description:
      'Returns the file contents as response body. The share must have exactly one path defined and it must be a directory for this to work',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string(), path: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesIdDirs = os
  .route({
    method: 'GET',
    path: '/shares/{id}/dirs',
    tags: ['public shares'],
    summary: 'Read directory contents',
    description:
      'Returns the contents of the specified directory for the specified share. The share must have exactly one path defined and it must be a directory for this to work',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string(), path: v.optional(v.string()) }))
  .output(v.array(DirEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesIdFileName = os
  .route({
    method: 'POST',
    path: '/shares/{id}/{fileName}',
    tags: ['public shares'],
    summary: 'Upload a single file to the shared path',
    description:
      'The share must be defined with the write scope and the associated user must have the upload/overwrite permissions',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string(), fileName: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
