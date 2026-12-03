import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResultSchema, SearchRequestSchema } from '../components'

const t = initTRPC.create()

export const aiAlphaSearchMessagesRouter = t.router({
  postAiAlphaSearchMessages: t.procedure
    .input(SearchRequestSchema)
    .output(
      z.object({
        ok: z
          .boolean()
          .meta({ description: 'Boolean indicating whether or not the request was successful' }),
        results: z.array(ResultSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
