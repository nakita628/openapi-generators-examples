import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const pirateRouter = t.router({
  getPirateGenerateInsult: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateGenerateLoremIpsum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateGenerateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variation: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateTranslate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
