import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetEndpointAttributesRouter = t.router({
  getActionSetEndpointAttributes: t.procedure
    .input(
      v.object({
        EndpointArn: v.string(),
        Attributes: v.record(v.string(), StringSchema),
        Action: v.literal('SetEndpointAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetEndpointAttributes: t.procedure
    .input(
      v.object({ Action: v.literal('SetEndpointAttributes'), Version: v.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
