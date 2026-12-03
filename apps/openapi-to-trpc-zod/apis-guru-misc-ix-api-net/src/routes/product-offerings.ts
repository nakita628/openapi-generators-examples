import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductOfferingPartialSchema, ProductOfferingSchema } from '../components'

const t = initTRPC.create()

export const productOfferingsRouter = t.router({
  getProductOfferings: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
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
        bandwidth: z.int().exactOptional(),
        physical_port_speed: z.int().exactOptional(),
        service_provider_region: z.string().exactOptional(),
        service_provider_pop: z.string().exactOptional(),
        delivery_method: z.enum(['dedicated', 'shared']).exactOptional(),
        cloud_key: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.array(ProductOfferingPartialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductOfferingsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(ProductOfferingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
