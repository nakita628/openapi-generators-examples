import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const productRouter = t.router({
  getProduct: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProduct: t.procedure.output(Schema.toStandardSchemaV1(NetlicensingSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductProductNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductProductNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProductProductNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productNumber: Schema.String,
          forceCascade: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
