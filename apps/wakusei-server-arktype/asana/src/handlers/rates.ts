import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RateOrPlaceholderCompactSchema,
  RateRequestSchema,
  RateResponseSchema,
  RateUpdateRequestSchema,
} from '../components'

export const getRates = os
  .route({
    method: 'GET',
    path: '/rates',
    tags: ['Rates'],
    summary: 'Get multiple rates',
    description:
      'Returns a list of `rate` records. The possible types for `parent` in this request are `project`. An additional `resource` (`user` GID or `placeholder` GID) can be passed in to filter to a specific rate.\n\nModifying placeholder rates is only available for Enterprise and Enterprise+ users.',
    successDescription: 'Successfully retrieved the requested rates.',
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'parent?': type('string'),
      'resource?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'offset' | 'path' | 'uri'").array(),
        ),
      ),
    }),
  )
  .output(
    type({ 'data?': type(RateOrPlaceholderCompactSchema).array(), 'next_page?': NextPageSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRates = os
  .route({
    method: 'POST',
    path: '/rates',
    tags: ['Rates'],
    summary: 'Create a rate',
    description: 'Creates a new rate for a `parent` + `resource` combination.',
    successStatus: 201,
    successDescription: 'Successfully created a new rate.',
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
          ).array(),
        ),
      ),
      'data?': RateRequestSchema,
    }),
  )
  .output(type({ 'data?': RateResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRatesRateGid = os
  .route({
    method: 'GET',
    path: '/rates/{rate_gid}',
    tags: ['Rates'],
    summary: 'Get a rate',
    description: 'Returns the complete rate record for a single rate.',
    successDescription: 'Successfully retrieved the record for a single rate.',
  })
  .input(
    type({
      rate_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': RateResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRatesRateGid = os
  .route({
    method: 'PUT',
    path: '/rates/{rate_gid}',
    tags: ['Rates'],
    summary: 'Update a rate',
    description:
      'An existing rate can be updated by making a PUT request on the URL for\nthat rate. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged. (note that at this time, the only field that can be updated is the `rate` field.)\n\nReturns the complete updated rate record.',
    successDescription: 'Successfully updated the rate.',
  })
  .input(
    type({
      rate_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
          ).array(),
        ),
      ),
      'data?': RateUpdateRequestSchema,
    }),
  )
  .output(type({ 'data?': RateResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRatesRateGid = os
  .route({
    method: 'DELETE',
    path: '/rates/{rate_gid}',
    tags: ['Rates'],
    summary: 'Delete a rate',
    description: 'Deletes a rate.',
    successDescription: 'Successfully deleted the rate.',
  })
  .input(
    type({
      rate_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
