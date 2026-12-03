import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const seerRouter = t.router({
  getSeerModels: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          models: Schema.Array(Schema.String).annotate({
            description: 'Names of the LLM models Seer uses',
          }),
        }).annotate({
          description: 'Response containing list of actively used LLM model names from Seer.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
