import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const emailRouter = t.router({
  postEmailEnrich: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Email: Schema.optionalKey(Schema.String) }).annotate({
          jsonSchemaExamples: [{ Email: '' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
