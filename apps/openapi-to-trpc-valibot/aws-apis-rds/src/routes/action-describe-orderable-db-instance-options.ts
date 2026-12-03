import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeOrderableDBInstanceOptionsRouter = t.router({
  getActionDescribeOrderableDBInstanceOptions: t.procedure
    .input(
      v.object({
        Engine: v.string(),
        EngineVersion: v.optional(v.string()),
        DBInstanceClass: v.optional(v.string()),
        LicenseModel: v.optional(v.string()),
        AvailabilityZoneGroup: v.optional(v.string()),
        Vpc: v.optional(v.boolean()),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeOrderableDBInstanceOptions'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeOrderableDBInstanceOptions: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeOrderableDBInstanceOptions'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
