import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  getAuthorize: t.procedure
    .input(
      z.object({
        response_type: z.literal('code'),
        client_id: z.string(),
        redirect_uri: z.url().exactOptional(),
        state: z.string().exactOptional(),
        scope: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
