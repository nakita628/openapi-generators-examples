import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResultSchema, SearchRequestSchema } from '../components'

const t = initTRPC.create()

export const aiAlphaSearchMessagesRouter = t.router({
  postAiAlphaSearchMessages: t.procedure
    .input(SearchRequestSchema)
    .output(
      v.object({
        ok: v.pipe(
          v.boolean(),
          v.description('Boolean indicating whether or not the request was successful'),
        ),
        results: v.optional(v.array(ResultSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
