import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          propWithReadOnly: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          propWithWriteOnly: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          propWithReadOnly: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          propWithWriteOnly: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
