import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBlockTypeOauthAuthorize: t.procedure
    .input(
      z.object({
        blockType: z.string(),
        clientId: z.string().exactOptional(),
        state: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
