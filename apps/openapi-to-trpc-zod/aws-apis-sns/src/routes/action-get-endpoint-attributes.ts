import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetEndpointAttributesRouter = t.router({
  getActionGetEndpointAttributes: t.procedure
    .input(
      z.object({
        EndpointArn: z.string(),
        Action: z.literal('GetEndpointAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetEndpointAttributes: t.procedure
    .input(
      z.object({ Action: z.literal('GetEndpointAttributes'), Version: z.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
