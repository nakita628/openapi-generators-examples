import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductOfferingPartialSchema, ProductOfferingSchema } from '../components'

const t = initTRPC.create()

export const productOfferingsRouter = t.router({
  getProductOfferings: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          type: v.picklist(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc']),
          name: v.string(),
          handover_metro_area: v.string(),
          handover_metro_area_network: v.string(),
          service_metro_area: v.string(),
          service_metro_area_network: v.string(),
          service_provider: v.string(),
          downgrade_allowed: v.picklist(['true', 'true']),
          upgrade_allowed: v.picklist(['true', 'false']),
          bandwidth: v.pipe(v.number(), v.integer()),
          physical_port_speed: v.pipe(v.number(), v.integer()),
          service_provider_region: v.string(),
          service_provider_pop: v.string(),
          delivery_method: v.picklist(['dedicated', 'shared']),
          cloud_key: v.string(),
          fields: v.string(),
        }),
      ),
    )
    .output(v.array(ProductOfferingPartialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductOfferingsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ProductOfferingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
