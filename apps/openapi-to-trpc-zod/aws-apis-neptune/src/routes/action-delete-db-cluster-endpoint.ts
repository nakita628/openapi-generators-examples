import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBClusterEndpointRouter = t.router({
  getActionDeleteDBClusterEndpoint: t.procedure
    .input(
      z.object({
        DBClusterEndpointIdentifier: z.string(),
        Action: z.literal('DeleteDBClusterEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterEndpoint: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
