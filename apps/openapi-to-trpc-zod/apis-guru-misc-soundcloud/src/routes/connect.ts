import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const connectRouter = t.router({
  getConnect: t.procedure
    .input(
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        response_type: z.enum(['code', 'token', 'code_and_token']),
        scope: z.string(),
        state: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
