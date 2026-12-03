import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const phoneRouter = t.router({
  postPhoneEnrich: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Phone: Schema.optionalKey(Schema.String) }).annotate({
          jsonSchemaExamples: [{ Phone: '' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
