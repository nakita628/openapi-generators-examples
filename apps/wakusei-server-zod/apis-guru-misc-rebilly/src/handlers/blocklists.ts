import { os } from '@orpc/server'
import * as z from 'zod'
import { BlocklistSchema, SelfLinkSchema, ServerTimestampSchema } from '../components'

export const getBlocklists = os
  .route({
    method: 'GET',
    path: '/blocklists',
    tags: ['Blocklists'],
    summary: 'Retrieve a list of blocklists',
    description: 'Retrieve a list of blocklists.\n',
    successDescription: 'A list of Blocklists was retrieved successfully.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      q: z.string().exactOptional(),
    }),
  )
  .output(z.array(BlocklistSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlocklists = os
  .route({
    method: 'POST',
    path: '/blocklists',
    tags: ['Blocklists'],
    summary: 'Create a blocklist',
    description: 'Create a blocklist.\n',
    successStatus: 201,
    successDescription: 'Blocklist was created.',
  })
  .input(BlocklistSchema)
  .output(BlocklistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocklistsId = os
  .route({
    method: 'GET',
    path: '/blocklists/{id}',
    tags: ['Blocklists'],
    summary: 'Retrieve a blocklist',
    description: 'Retrieve a blocklist with specified identifier string.\n',
    successDescription: 'Blocklist was retrieved successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(BlocklistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBlocklistsId = os
  .route({
    method: 'PUT',
    path: '/blocklists/{id}',
    tags: ['Blocklists'],
    summary: 'Create a blocklist with predefined ID',
    description: 'Create a blocklist with predefined identifier string.\n',
    successStatus: 201,
    successDescription: 'Blocklist was created.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(SelfLinkSchema)
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: 'The blocklist created time.',
      }).exactOptional(),
      expirationTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The blocklist expiration time.' })
        .exactOptional(),
      type: z
        .enum([
          'payment-card',
          'bank-account',
          'customer-id',
          'email',
          'email-domain',
          'ip-address',
          'country',
          'fingerprint',
          'bin',
          'address',
        ])
        .meta({ description: 'The blocklist type.' }),
      updatedTime: ServerTimestampSchema.meta({
        description: 'The blocklist updated time.',
      }).exactOptional(),
      value: z.string().meta({ description: 'The blocklist value.' }),
    }),
  )
  .output(BlocklistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBlocklistsId = os
  .route({
    method: 'DELETE',
    path: '/blocklists/{id}',
    tags: ['Blocklists'],
    summary: 'Delete a blocklist',
    description: 'Delete a blocklist with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Blocklist was deleted.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
