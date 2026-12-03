import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAvailabilityZonesRouter = t.router({
  getActionDescribeAvailabilityZones: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        ZoneName: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ZoneId: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        AllAvailabilityZones: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeAvailabilityZones'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAvailabilityZones: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeAvailabilityZones'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
