import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteEndpointRouter = t.router({
  getActionDeleteEndpoint: t.procedure
    .input(
      v.object({
        EndpointArn: v.string(),
        Action: v.literal('DeleteEndpoint'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEndpoint: t.procedure
    .input(v.object({ Action: v.literal('DeleteEndpoint'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
