import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SftpHostKeyEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(SftpHostKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
