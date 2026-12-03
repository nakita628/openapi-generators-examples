import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tunnelauthRouter = t.router({
  getTunnelauth: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        name: z.string().exactOptional(),
        port: z.int32().exactOptional(),
        pb: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTunnelauth: t.procedure
    .input(
      z.object({
        op: z.string().exactOptional(),
        id: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        name: z.string().exactOptional(),
        port: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
