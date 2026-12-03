import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  KeySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../components'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys',
    tags: ['keys'],
    summary: 'Get all keys',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing a list of keys',
  })
  .input(
    type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': type('string'),
      'before?': type('string'),
      'before_id?': type('string'),
      'from?': type('string'),
      'from_id?': type('string'),
      'id_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': type('string'),
      'results_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'select?': type('string'),
      'sort?': type('string'),
      'until?': type('string'),
      'until_id?': type('string'),
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'secret?': type('string'),
      'label?': type('string'),
      'is_read_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(KeySchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeys = os
  .route({
    method: 'POST',
    path: '/keys',
    tags: ['keys'],
    summary: 'Create key',
    description: 'Can only be used by an **administrative** user.',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(KeySchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysId = os
  .route({
    method: 'GET',
    path: '/keys/{id}',
    tags: ['keys'],
    summary: 'Get key',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the key',
  })
  .input(type({ id: type('string') }))
  .output(KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKeysId = os
  .route({
    method: 'PUT',
    path: '/keys/{id}',
    tags: ['keys'],
    summary: 'Update existing key',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    type({
      id: type('string'),
      'is_read_only?': type('boolean').describe(
        'Whether or not this key can only read and not write.',
      ),
      'label?': type('string').describe('Custom label for this API key.'),
      'secret?': type('string').describe('The secret token for authentication.'),
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'url?': UrlSchema,
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysId = os
  .route({
    method: 'DELETE',
    path: '/keys/{id}',
    tags: ['keys'],
    summary: 'Delete key',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(type({ id: type('string') }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
