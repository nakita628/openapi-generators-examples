import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBProxyEndpointRouter = t.router({
  getActionDeleteDBProxyEndpoint: t.procedure
    .input(
      v.object({
        DBProxyEndpointName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        Action: v.literal('DeleteDBProxyEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBProxyEndpoint: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteDBProxyEndpoint'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
