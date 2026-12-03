import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBProxyEndpointRouter = t.router({
  getActionDeleteDBProxyEndpoint: t.procedure
    .input(
      z.object({
        DBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63),
        Action: z.literal('DeleteDBProxyEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBProxyEndpoint: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteDBProxyEndpoint'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
