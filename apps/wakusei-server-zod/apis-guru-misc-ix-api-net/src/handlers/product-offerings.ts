import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      type: z.enum(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc']).exactOptional(),
      name: z.string().exactOptional(),
      handover_metro_area: z.string().exactOptional(),
      handover_metro_area_network: z.string().exactOptional(),
      service_metro_area: z.string().exactOptional(),
      service_metro_area_network: z.string().exactOptional(),
      service_provider: z.string().exactOptional(),
      downgrade_allowed: z.enum(['true', 'true']).exactOptional(),
      upgrade_allowed: z.enum(['true', 'false']).exactOptional(),
      bandwidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      physical_port_speed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      service_provider_region: z.string().exactOptional(),
      service_provider_pop: z.string().exactOptional(),
      delivery_method: z.enum(['dedicated', 'shared']).exactOptional(),
      cloud_key: z.string().exactOptional(),
      fields: z.string().exactOptional(),
    }),
  )
  .output(z.array(ProductOfferingPartialSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductOfferingsId = os
  .route({
    method: 'GET',
    path: '/product-offerings/{id}',
    tags: ['product-offerings'],
    description: 'Get a single products-offering by id.',
    successDescription: 'Polymorphic Product Offering',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(ProductOfferingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
