import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeOrderableDBInstanceOptionsRouter = t.router({
  getActionDescribeOrderableDBInstanceOptions: t.procedure
    .input(
      z.object({
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        AvailabilityZoneGroup: z.string().exactOptional(),
        Vpc: z.boolean().exactOptional(),
        Filters: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOrderableDBInstanceOptions'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeOrderableDBInstanceOptions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOrderableDBInstanceOptions'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
