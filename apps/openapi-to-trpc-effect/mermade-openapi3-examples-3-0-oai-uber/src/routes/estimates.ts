import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PriceEstimateSchema, ProductSchema } from '../components'

const t = initTRPC.create()

export const estimatesRouter = t.router({
  getEstimatesPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_latitude: Schema.Number,
          start_longitude: Schema.Number,
          end_latitude: Schema.Number,
          end_longitude: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PriceEstimateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEstimatesTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_latitude: Schema.Number,
          start_longitude: Schema.Number,
          customer_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          product_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
