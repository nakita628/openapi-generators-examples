import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BundleEntitySchema } from '../components'

const t = initTRPC.create()

export const bundlesRouter = t.router({
  getBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort_by: Schema.optionalKey(Schema.Struct({})),
          filter: Schema.optionalKey(Schema.Struct({})),
          filter_gt: Schema.optionalKey(Schema.Struct({})),
          filter_gteq: Schema.optionalKey(Schema.Struct({})),
          filter_like: Schema.optionalKey(Schema.Struct({})),
          filter_lt: Schema.optionalKey(Schema.Struct({})),
          filter_lteq: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BundleEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundles: t.procedure.output(Schema.toStandardSchemaV1(BundleEntitySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBundlesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BundleEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBundlesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBundlesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BundleEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundlesIdShare: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
