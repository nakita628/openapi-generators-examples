import { os } from '@orpc/server'
import * as z from 'zod'
import { PublicKeyEntitySchema } from '../components'

export const getPublicKeys = os
  .route({
    method: 'GET',
    path: '/public_keys',
    tags: ['public_keys'],
    summary: 'List Public Keys',
    description: 'List Public Keys',
    successDescription: 'A list of PublicKeys objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PublicKeyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicKeys = os
  .route({
    method: 'POST',
    path: '/public_keys',
    tags: ['public_keys'],
    summary: 'Create Public Key',
    description: 'Create Public Key',
    successStatus: 201,
    successDescription: 'The PublicKeys object.',
  })
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicKeysId = os
  .route({
    method: 'GET',
    path: '/public_keys/{id}',
    tags: ['public_keys'],
    summary: 'Show Public Key',
    description: 'Show Public Key',
    successDescription: 'The PublicKeys object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicKeysId = os
  .route({
    method: 'DELETE',
    path: '/public_keys/{id}',
    tags: ['public_keys'],
    summary: 'Delete Public Key',
    description: 'Delete Public Key',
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

export const patchPublicKeysId = os
  .route({
    method: 'PATCH',
    path: '/public_keys/{id}',
    tags: ['public_keys'],
    summary: 'Update Public Key',
    description: 'Update Public Key',
    successDescription: 'The PublicKeys object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
