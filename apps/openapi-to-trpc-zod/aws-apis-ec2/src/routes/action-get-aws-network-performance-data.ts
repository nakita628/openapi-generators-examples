import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataQuerySchema } from '../components'

const t = initTRPC.create()

export const ActionGetAwsNetworkPerformanceDataRouter = t.router({
  getActionGetAwsNetworkPerformanceData: t.procedure
    .input(
      z.object({
        DataQuery: z.array(DataQuerySchema).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetAwsNetworkPerformanceData'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAwsNetworkPerformanceData: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetAwsNetworkPerformanceData'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
