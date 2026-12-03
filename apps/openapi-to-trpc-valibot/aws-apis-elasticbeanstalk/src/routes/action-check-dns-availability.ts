import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCheckDNSAvailabilityRouter = t.router({
  getActionCheckDNSAvailability: t.procedure
    .input(
      v.object({
        CNAMEPrefix: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63)),
        Action: v.literal('CheckDNSAvailability'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCheckDNSAvailability: t.procedure
    .input(
      v.object({ Action: v.literal('CheckDNSAvailability'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
