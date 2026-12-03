import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCheckDNSAvailabilityRouter = t.router({
  getActionCheckDNSAvailability: t.procedure
    .input(
      z.object({
        CNAMEPrefix: z.string().min(4).max(63),
        Action: z.literal('CheckDNSAvailability'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCheckDNSAvailability: t.procedure
    .input(
      z.object({ Action: z.literal('CheckDNSAvailability'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
