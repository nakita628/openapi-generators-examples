import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SdkTypeSchema, SdkTypesSchema } from '../components'

const t = initTRPC.create()

export const sdktypesRouter = t.router({
  getSdktypesSdktypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sdktype_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SdkTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSdktypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          position: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
