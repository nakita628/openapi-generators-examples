import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ServiceUpdateName: v.optional(v.string()),
        ReplicationGroupIds: v.optional(v.pipe(v.array(StringSchema), v.maxLength(20))),
        CacheClusterIds: v.optional(v.pipe(v.array(StringSchema), v.maxLength(20))),
        Engine: v.optional(v.string()),
        ServiceUpdateStatus: v.optional(v.pipe(v.array(ServiceUpdateStatusSchema), v.maxLength(3))),
        ServiceUpdateTimeRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StartTime: v.intersect([
                  TStampSchema,
                  v.pipe(v.any(), v.description('The start time of the time range filter')),
                ]),
                EndTime: v.intersect([
                  TStampSchema,
                  v.pipe(v.any(), v.description('The end time of the time range filter')),
                ]),
              }),
            ),
            v.description(
              'Filters update actions from the service updates that are in available status during the time range.',
            ),
          ),
        ),
        UpdateActionStatus: v.optional(v.pipe(v.array(UpdateActionStatusSchema), v.maxLength(9))),
        ShowNodeLevelUpdateStatus: v.optional(v.boolean()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeUpdateActions'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUpdateActions: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeUpdateActions'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
