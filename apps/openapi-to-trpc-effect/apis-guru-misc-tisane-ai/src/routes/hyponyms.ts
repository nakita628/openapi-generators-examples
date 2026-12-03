import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const hyponymsRouter = t.router({
  getHyponyms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          family: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] }),
          ),
          maxLevel: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{max_number_of_levels}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
