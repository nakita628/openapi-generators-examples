import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetEndpointAttributesRouter = t.router({
  getActionGetEndpointAttributes: t.procedure
    .input(
      v.object({
        EndpointArn: v.string(),
        Action: v.literal('GetEndpointAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetEndpointAttributes: t.procedure
    .input(
      v.object({ Action: v.literal('GetEndpointAttributes'), Version: v.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
