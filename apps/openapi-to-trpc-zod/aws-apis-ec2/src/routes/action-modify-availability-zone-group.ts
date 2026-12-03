import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyAvailabilityZoneGroupRouter = t.router({
  getActionModifyAvailabilityZoneGroup: t.procedure
    .input(
      z.object({
        GroupName: z.string(),
        OptInStatus: z.enum(['opted-in', 'not-opted-in']),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyAvailabilityZoneGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAvailabilityZoneGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyAvailabilityZoneGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
