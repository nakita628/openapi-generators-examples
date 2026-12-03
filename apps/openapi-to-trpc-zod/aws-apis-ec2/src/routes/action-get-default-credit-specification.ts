import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetDefaultCreditSpecificationRouter = t.router({
  getActionGetDefaultCreditSpecification: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceFamily: z.enum(['t2', 't3', 't3a', 't4g']),
        Action: z.literal('GetDefaultCreditSpecification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetDefaultCreditSpecification: t.procedure
    .input(
      z.object({
        Action: z.literal('GetDefaultCreditSpecification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
