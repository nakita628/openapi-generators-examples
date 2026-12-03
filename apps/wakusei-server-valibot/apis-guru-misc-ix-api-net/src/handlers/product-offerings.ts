import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      type: v.optional(v.picklist(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc'])),
      name: v.optional(v.string()),
      handover_metro_area: v.optional(v.string()),
      handover_metro_area_network: v.optional(v.string()),
      service_metro_area: v.optional(v.string()),
      service_metro_area_network: v.optional(v.string()),
      service_provider: v.optional(v.string()),
      downgrade_allowed: v.optional(v.picklist(['true', 'true'])),
      upgrade_allowed: v.optional(v.picklist(['true', 'false'])),
      bandwidth: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      physical_port_speed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      service_provider_region: v.optional(v.string()),
      service_provider_pop: v.optional(v.string()),
      delivery_method: v.optional(v.picklist(['dedicated', 'shared'])),
      cloud_key: v.optional(v.string()),
      fields: v.optional(v.string()),
    }),
  )
  .output(v.array(ProductOfferingPartialSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductOfferingsId = os
  .route({
    method: 'GET',
    path: '/product-offerings/{id}',
    tags: ['product-offerings'],
    description: 'Get a single products-offering by id.',
    successDescription: 'Polymorphic Product Offering',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(ProductOfferingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
