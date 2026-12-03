import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessEndpointRouter = t.router({
  getActionDeleteVerifiedAccessEndpoint: t.procedure
    .input(
      z.object({
        VerifiedAccessEndpointId: z.string(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteVerifiedAccessEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessEndpoint: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteVerifiedAccessEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
