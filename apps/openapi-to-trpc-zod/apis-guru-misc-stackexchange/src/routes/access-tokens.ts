import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const accessTokensRouter = t.router({
  getAccessTokensAccessTokens: t.procedure
    .input(
      z.object({
        accessTokens: z.string(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessTokensAccessTokensInvalidate: t.procedure
    .input(
      z.object({
        accessTokens: z.string(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
