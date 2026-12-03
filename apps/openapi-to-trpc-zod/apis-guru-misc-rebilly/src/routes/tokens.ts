import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CompositeTokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokens: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(CompositeTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokens: t.procedure
    .input(CompositeTokenSchema)
    .output(CompositeTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(CompositeTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
