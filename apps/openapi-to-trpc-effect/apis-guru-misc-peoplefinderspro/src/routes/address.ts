import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const addressRouter = t.router({
  postAddressAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Input: Schema.optionalKey(Schema.String) }).annotate({
          jsonSchemaExamples: [{ Input: '1821 Q' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
