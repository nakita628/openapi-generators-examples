import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getcitystandardRouter = t.router({
  getGetcitystandard: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, city: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CityStandard: Schema.optionalKey(Schema.String),
          Code: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
