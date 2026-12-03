import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductOfferingPartialSchema, ProductOfferingSchema } from '../components'

const t = initTRPC.create()

export const productOfferingsRouter = t.router({
  getProductOfferings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc']),
          ),
          name: Schema.optionalKey(Schema.String),
          handover_metro_area: Schema.optionalKey(Schema.String),
          handover_metro_area_network: Schema.optionalKey(Schema.String),
          service_metro_area: Schema.optionalKey(Schema.String),
          service_metro_area_network: Schema.optionalKey(Schema.String),
          service_provider: Schema.optionalKey(Schema.String),
          downgrade_allowed: Schema.optionalKey(Schema.Literals(['true', 'true'])),
          upgrade_allowed: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          bandwidth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          physical_port_speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          service_provider_region: Schema.optionalKey(Schema.String),
          service_provider_pop: Schema.optionalKey(Schema.String),
          delivery_method: Schema.optionalKey(Schema.Literals(['dedicated', 'shared'])),
          cloud_key: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductOfferingPartialSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductOfferingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(ProductOfferingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
