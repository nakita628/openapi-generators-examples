import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const validateEntityRouter = t.router({
  postValidateEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location: Schema.String,
          entity: Schema.Record(Schema.String, Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
