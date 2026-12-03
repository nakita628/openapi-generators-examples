import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  IsOnlineSchema,
  RequestCounterSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SerialNumberSchema,
  SpotGetSchema,
  SpotSetSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getSpots = os
  .route({
    method: 'GET',
    path: '/spots',
    tags: ['spots'],
    summary: 'Get all spots',
    successDescription: 'A JSON object containing a list of spots',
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
      'is_online?': IsOnlineSchema,
      'request_counter?': RequestCounterSchema,
      'serial_number?': SerialNumberSchema,
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(SpotGetSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsId = os
  .route({
    method: 'GET',
    path: '/spots/{id}',
    tags: ['spots'],
    summary: 'Get spot',
    successDescription: 'A JSON object containing the spot',
  })
  .input(type({ id: type('string') }))
  .output(SpotGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpotsId = os
  .route({
    method: 'PUT',
    path: '/spots/{id}',
    tags: ['spots'],
    summary: 'Update existing spot',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(type({ id: type('string') }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsIdSets = os
  .route({
    method: 'GET',
    path: '/spots/{id}/sets',
    tags: ['spots'],
    summary: 'Get spotsets',
    successDescription: 'A JSON object containing the spotset',
  })
  .input(type({ id: type('string') }))
  .output(SpotSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpotsIdSets = os
  .route({
    method: 'POST',
    path: '/spots/{id}/sets',
    tags: ['spots'],
    summary: 'Create spotset',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(type({ id: type('string') }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsIdSetsSetId = os
  .route({
    method: 'GET',
    path: '/spots/{id}/sets/{setId}',
    tags: ['spots'],
    summary: 'Get spotset',
    successDescription: 'A JSON object containing the spotset',
  })
  .input(type({ id: type('string'), setId: type('string') }))
  .output(SpotSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpotsIdSetsSetId = os
  .route({
    method: 'PUT',
    path: '/spots/{id}/sets/{setId}',
    tags: ['spots'],
    summary: 'Update existing spotset',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    type({
      id: type('string'),
      setId: type('string'),
      'delete?': type('boolean').describe(
        'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
      ),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
