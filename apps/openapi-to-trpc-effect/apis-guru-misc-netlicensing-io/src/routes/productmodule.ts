import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const productmoduleRouter = t.router({
  getProductmodule: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductmodule: t.procedure
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductmoduleProductModuleNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ productModuleNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductmoduleProductModuleNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ productModuleNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProductmoduleProductModuleNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productModuleNumber: Schema.String,
          forceCascade: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
