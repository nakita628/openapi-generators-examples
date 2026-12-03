import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ServiceUpdateStatusSchema,
  StringSchema,
  TStampSchema,
  UpdateActionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDescribeUpdateActionsRouter = t.router({
  getActionDescribeUpdateActions: t.procedure
    .input(
      z.object({
        ServiceUpdateName: z.string().exactOptional(),
        ReplicationGroupIds: z.array(StringSchema).max(20).exactOptional(),
        CacheClusterIds: z.array(StringSchema).max(20).exactOptional(),
        Engine: z.string().exactOptional(),
        ServiceUpdateStatus: z.array(ServiceUpdateStatusSchema).max(3).exactOptional(),
        ServiceUpdateTimeRange: z
          .object({
            StartTime: z
              .intersection(
                TStampSchema,
                z.any().meta({ description: 'The start time of the time range filter' }),
              )
              .exactOptional(),
            EndTime: z
              .intersection(
                TStampSchema,
                z.any().meta({ description: 'The end time of the time range filter' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Filters update actions from the service updates that are in available status during the time range.',
          })
          .exactOptional(),
        UpdateActionStatus: z.array(UpdateActionStatusSchema).max(9).exactOptional(),
        ShowNodeLevelUpdateStatus: z.boolean().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUpdateActions'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUpdateActions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUpdateActions'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
