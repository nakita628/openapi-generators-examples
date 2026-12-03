import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAvailabilityZonesRouter = t.router({
  getActionDescribeAvailabilityZones: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        ZoneName: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ZoneId: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        AllAvailabilityZones: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeAvailabilityZones'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAvailabilityZones: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeAvailabilityZones'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
