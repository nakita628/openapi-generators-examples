import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductOfferingPartialSchema, ProductOfferingSchema } from '../components'

export const getProductOfferings = os
  .route({
    method: 'GET',
    path: '/product-offerings',
    tags: ['product-offerings'],
    description: 'List all (filtered) products-offerings available on the platform',
    successDescription: 'List of: Polymorphic Product Offering',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'type?': type("'exchange_lan' | 'p2p_vc' | 'mp2mp_vc' | 'p2mp_vc' | 'cloud_vc'"),
      'name?': type('string'),
      'handover_metro_area?': type('string'),
      'handover_metro_area_network?': type('string'),
      'service_metro_area?': type('string'),
      'service_metro_area_network?': type('string'),
      'service_provider?': type('string'),
      'downgrade_allowed?': type("'true' | 'true'"),
      'upgrade_allowed?': type("'true' | 'false'"),
      'bandwidth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'physical_port_speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'service_provider_region?': type('string'),
      'service_provider_pop?': type('string'),
      'delivery_method?': type("'dedicated' | 'shared'"),
      'cloud_key?': type('string'),
      'fields?': type('string'),
    }),
  )
  .output(type(ProductOfferingPartialSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductOfferingsId = os
  .route({
    method: 'GET',
    path: '/product-offerings/{id}',
    tags: ['product-offerings'],
    description: 'Get a single products-offering by id.',
    successDescription: 'Polymorphic Product Offering',
  })
  .input(type({ id: type('string').describe('') }))
  .output(ProductOfferingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
