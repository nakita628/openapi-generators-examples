import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[name][starts_with]': z
        .string()
        .meta({ examples: ['AT'] })
        .exactOptional(),
      'filter[name][contains]': z
        .string()
        .meta({ examples: ['T&T'] })
        .exactOptional(),
      'filter[name][ends_with]': z
        .string()
        .meta({ examples: ['T'] })
        .exactOptional(),
      'filter[country_code]': z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      'filter[mcc]': z
        .string()
        .meta({ examples: ['310'] })
        .exactOptional(),
      'filter[mnc]': z
        .string()
        .meta({ examples: ['410'] })
        .exactOptional(),
      'filter[tadig]': z
        .string()
        .meta({ examples: ['USACG'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(MobileOperatorNetworkSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
