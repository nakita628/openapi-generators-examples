import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const preflightRouter = t.router({
  putPreflightAutocheckinTicketnumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ticketnumber: Schema.String, emailAddress: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
