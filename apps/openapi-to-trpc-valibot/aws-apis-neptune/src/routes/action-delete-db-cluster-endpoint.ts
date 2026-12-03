import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBClusterEndpointRouter = t.router({
  getActionDeleteDBClusterEndpoint: t.procedure
    .input(
      v.object({
        DBClusterEndpointIdentifier: v.string(),
        Action: v.literal('DeleteDBClusterEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterEndpoint: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
