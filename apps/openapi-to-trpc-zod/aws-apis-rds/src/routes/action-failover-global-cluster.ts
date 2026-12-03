import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionFailoverGlobalClusterRouter = t.router({
  getActionFailoverGlobalCluster: t.procedure
    .input(
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        TargetDbClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        Action: z.literal('FailoverGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverGlobalCluster: t.procedure
    .input(
      z.object({ Action: z.literal('FailoverGlobalCluster'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
