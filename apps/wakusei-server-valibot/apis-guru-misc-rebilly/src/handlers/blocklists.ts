import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.string()),
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(BlocklistSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      createdTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('The blocklist created time.')),
      ),
      expirationTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The blocklist expiration time.'),
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The blocklist type.'),
      ),
      updatedTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('The blocklist updated time.')),
      ),
      value: v.pipe(v.string(), v.description('The blocklist value.')),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
