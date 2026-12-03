import { os } from '@orpc/server'
import * as v from 'valibot'
import { MobileOperatorNetworkSchema, PaginationMetaSchema } from '../components'

export const getMobileOperatorNetworks = os
  .route({
    method: 'GET',
    path: '/mobile_operator_networks',
    tags: ['Mobile Operator Networks'],
    summary: 'List mobile operator networks',
    description:
      "Telnyx has a set of GSM mobile operators partners that are available through our mobile network roaming. This resource is entirely managed by Telnyx and may change over time. That means that this resource won't allow any write operations for it. Still, it's available so it can be used as a support resource that can be related to other resources or become a configuration option.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[name][starts_with]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['AT'] }))),
      'filter[name][contains]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['T&T'] }))),
      'filter[name][ends_with]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
      'filter[mcc]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['310'] }))),
      'filter[mnc]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['410'] }))),
      'filter[tadig]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['USACG'] }))),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(MobileOperatorNetworkSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
