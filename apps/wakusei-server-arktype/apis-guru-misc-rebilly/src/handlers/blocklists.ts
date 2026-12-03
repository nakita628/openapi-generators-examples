import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type('string'),
      'q?': type('string'),
    }),
  )
  .output(type(BlocklistSchema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_links?': type(type(SelfLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'createdTime?': ServerTimestampSchema.describe('The blocklist created time.'),
      'expirationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The blocklist expiration time.'),
      type: type(
        "'payment-card' | 'bank-account' | 'customer-id' | 'email' | 'email-domain' | 'ip-address' | 'country' | 'fingerprint' | 'bin' | 'address'",
      ).describe('The blocklist type.'),
      'updatedTime?': ServerTimestampSchema.describe('The blocklist updated time.'),
      value: type('string').describe('The blocklist value.'),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
