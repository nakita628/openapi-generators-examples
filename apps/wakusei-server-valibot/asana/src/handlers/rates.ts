import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parent: v.optional(v.string()),
      resource: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['offset', 'path', 'uri'])),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(RateOrPlaceholderCompactSchema), next_page: NextPageSchema }),
    ),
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
      data: v.optional(RateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: RateResponseSchema })))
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
    v.object({
      rate_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: RateResponseSchema })))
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
    v.object({
      rate_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
      data: v.optional(RateUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: RateResponseSchema })))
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
    v.object({
      rate_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
