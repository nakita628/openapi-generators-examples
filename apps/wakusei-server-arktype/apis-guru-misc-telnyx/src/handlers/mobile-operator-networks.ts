import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[name][starts_with]?': type('string'),
      'filter[name][contains]?': type('string'),
      'filter[name][ends_with]?': type('string'),
      'filter[country_code]?': type('string'),
      'filter[mcc]?': type('string'),
      'filter[mnc]?': type('string'),
      'filter[tadig]?': type('string'),
    }),
  )
  .output(
    type({ 'data?': type(MobileOperatorNetworkSchema).array(), 'meta?': PaginationMetaSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
