import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const makePdfRouter = t.router({
  postMakePdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          html: Schema.optionalKey(Schema.String),
          key: Schema.String,
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
