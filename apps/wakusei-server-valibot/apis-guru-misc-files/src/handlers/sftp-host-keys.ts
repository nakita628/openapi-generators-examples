import { os } from '@orpc/server'
import * as v from 'valibot'
import { SftpHostKeyEntitySchema } from '../components'

export const getSftpHostKeys = os
  .route({
    method: 'GET',
    path: '/sftp_host_keys',
    tags: ['sftp_host_keys'],
    summary: 'List Sftp Host Keys',
    description: 'List Sftp Host Keys',
    successDescription: 'A list of SftpHostKeys objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(SftpHostKeyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSftpHostKeys = os
  .route({
    method: 'POST',
    path: '/sftp_host_keys',
    tags: ['sftp_host_keys'],
    summary: 'Create Sftp Host Key',
    description: 'Create Sftp Host Key',
    successStatus: 201,
    successDescription: 'The SftpHostKeys object.',
  })
  .output(SftpHostKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSftpHostKeysId = os
  .route({
    method: 'GET',
    path: '/sftp_host_keys/{id}',
    tags: ['sftp_host_keys'],
    summary: 'Show Sftp Host Key',
    description: 'Show Sftp Host Key',
    successDescription: 'The SftpHostKeys object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(SftpHostKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSftpHostKeysId = os
  .route({
    method: 'DELETE',
    path: '/sftp_host_keys/{id}',
    tags: ['sftp_host_keys'],
    summary: 'Delete Sftp Host Key',
    description: 'Delete Sftp Host Key',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSftpHostKeysId = os
  .route({
    method: 'PATCH',
    path: '/sftp_host_keys/{id}',
    tags: ['sftp_host_keys'],
    summary: 'Update Sftp Host Key',
    description: 'Update Sftp Host Key',
    successDescription: 'The SftpHostKeys object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(SftpHostKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
