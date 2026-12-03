import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      parent: z.string().exactOptional(),
      resource: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['offset', 'path', 'uri'])),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RateOrPlaceholderCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_by',
                'created_by.name',
                'currency_code',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'rate',
                'resource',
                'resource.name',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: RateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: RateResponseSchema.exactOptional() }))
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
    z.object({
      rate_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_by',
                'created_by.name',
                'currency_code',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'rate',
                'resource',
                'resource.name',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RateResponseSchema.exactOptional() }))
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
    z.object({
      rate_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_by',
                'created_by.name',
                'currency_code',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'rate',
                'resource',
                'resource.name',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: RateUpdateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: RateResponseSchema.exactOptional() }))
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
    z.object({
      rate_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
