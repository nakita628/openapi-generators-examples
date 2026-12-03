import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetEndpointAttributesRouter = t.router({
  getActionSetEndpointAttributes: t.procedure
    .input(
      z.object({
        EndpointArn: z.string(),
        Attributes: z.record(z.string(), StringSchema),
        Action: z.literal('SetEndpointAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetEndpointAttributes: t.procedure
    .input(
      z.object({ Action: z.literal('SetEndpointAttributes'), Version: z.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
