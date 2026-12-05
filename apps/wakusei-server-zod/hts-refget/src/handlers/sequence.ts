import { os } from '@orpc/server'
import * as z from 'zod'
import { MetadataSchema, RefgetServiceInfoSchema } from '../components'

export const getSequenceServiceInfo = os
  .route({
    method: 'GET',
    path: '/sequence/service-info',
    tags: ['Other'],
    summary: 'Retrieve a summary of features this API deployment supports',
    successDescription: 'Display of all known configurations for a service deployment',
  })
  .output(RefgetServiceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSequenceId = os
  .route({
    method: 'GET',
    path: '/sequence/{id}',
    tags: ['Sequence'],
    summary: 'Get a sequence from a hash',
    description: 'Retrieve a reference sequence using a hash function\n',
    successDescription:
      'Successful retrieval of sequence. Returned as a single string with no line breaks',
  })
  .input(
    z.object({
      id: z.string().default('6681ac2f62509cfc220d78751b8dc524'),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .exactOptional(),
      end: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSequenceIdMetadata = os
  .route({
    method: 'GET',
    path: '/sequence/{id}/metadata',
    tags: ['Metadata'],
    summary: 'Get reference metadata from a hash',
    description: 'Retrieve a metadata about a reference sequence using a hash identifier',
    successDescription: 'Successful retrieval of sequence metadata',
  })
  .input(z.object({ id: z.string().default('6681ac2f62509cfc220d78751b8dc524') }))
  .output(MetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
