import { os } from '@orpc/server'
import { type } from 'arktype'
import { LocationSchema, TimeLocationStateEnumSchema } from '../components'

export const getTimeLocationFeatures = os
  .route({ method: 'GET', path: '/time_location_features/', tags: ['time_location_features'] })
  .input(
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': type("'unknown' | 'stopped' | 'moving'"),
      'time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'time__gt?': type('string'),
      'time__gt_or_isnull?': type('string'),
      'time__gte?': type('string'),
      'time__gte_or_isnull?': type('string'),
      'time__lt?': type('string'),
      'time__lt_or_isnull?': type('string'),
      'time__lte?': type('string'),
      'time__lte_or_isnull?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
      'user?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimeLocationFeatures = os
  .route({
    method: 'POST',
    path: '/time_location_features/',
    tags: ['time_location_features'],
    successStatus: 201,
  })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      'accuracy?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'altitude?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'heading?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      id: type('string.uuid'),
      location: LocationSchema,
      model: type('string'),
      source: type('string'),
      'speed?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'state?': TimeLocationStateEnumSchema,
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      user: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimeLocationFeaturesId = os
  .route({ method: 'GET', path: '/time_location_features/{id}/', tags: ['time_location_features'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTimeLocationFeaturesId = os
  .route({ method: 'PUT', path: '/time_location_features/{id}/', tags: ['time_location_features'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      'accuracy?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'altitude?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'heading?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      location: LocationSchema,
      model: type('string'),
      source: type('string'),
      'speed?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'state?': TimeLocationStateEnumSchema,
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      user: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTimeLocationFeaturesId = os
  .route({
    method: 'DELETE',
    path: '/time_location_features/{id}/',
    tags: ['time_location_features'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTimeLocationFeaturesId = os
  .route({
    method: 'PATCH',
    path: '/time_location_features/{id}/',
    tags: ['time_location_features'],
  })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      'accuracy?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'altitude?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'heading?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'location?': LocationSchema,
      'model?': type('string'),
      'source?': type('string'),
      'speed?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'state?': TimeLocationStateEnumSchema,
      'time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
