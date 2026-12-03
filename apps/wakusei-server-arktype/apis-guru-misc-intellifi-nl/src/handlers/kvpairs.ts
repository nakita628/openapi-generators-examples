import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  KeyValuePairSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getKvpairs = os
  .route({
    method: 'GET',
    path: '/kvpairs',
    tags: ['kvpairs'],
    summary: 'Get all key-value pairs',
    successDescription: 'A JSON object containing a list of key-value pairs',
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
      'kv_key?': type('string'),
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(KeyValuePairSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKvpairs = os
  .route({
    method: 'POST',
    path: '/kvpairs',
    tags: ['kvpairs'],
    summary: 'Create key-value pair',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(KeyValuePairSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKvpairsId = os
  .route({
    method: 'GET',
    path: '/kvpairs/{id}',
    tags: ['kvpairs'],
    summary: 'Get key-value pair',
    successDescription: 'A JSON object containing the subscription',
  })
  .input(type({ id: type('string') }))
  .output(KeyValuePairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKvpairsId = os
  .route({
    method: 'PUT',
    path: '/kvpairs/{id}',
    tags: ['kvpairs'],
    summary: 'Update existing Key-value pair',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    type({
      id: type('string'),
      'kv_value?': type('unknown | null').describe('The value of the key value pair.'),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKvpairsId = os
  .route({
    method: 'DELETE',
    path: '/kvpairs/{id}',
    tags: ['kvpairs'],
    summary: 'Delete key-value pair',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(type({ id: type('string') }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
