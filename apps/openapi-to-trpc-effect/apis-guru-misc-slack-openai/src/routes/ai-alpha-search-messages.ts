import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResultSchema, SearchRequestSchema } from '../components'

const t = initTRPC.create()

export const aiAlphaSearchMessagesRouter = t.router({
  postAiAlphaSearchMessages: t.procedure
    .input(Schema.toStandardSchemaV1(SearchRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.annotate({
            description: 'Boolean indicating whether or not the request was successful',
          }),
          results: Schema.optionalKey(Schema.Array(ResultSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
