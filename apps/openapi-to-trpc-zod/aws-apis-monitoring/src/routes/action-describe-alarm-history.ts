import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AlarmTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAlarmHistoryRouter = t.router({
  getActionDescribeAlarmHistory: t.procedure
    .input(
      z.object({
        AlarmName: z.string().min(1).max(255).exactOptional(),
        AlarmTypes: z.array(AlarmTypeSchema).exactOptional(),
        HistoryItemType: z.enum(['ConfigurationUpdate', 'StateUpdate', 'Action']).exactOptional(),
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        MaxRecords: z.int().min(1).max(100).exactOptional(),
        NextToken: z.string().exactOptional(),
        ScanBy: z.enum(['TimestampDescending', 'TimestampAscending']).exactOptional(),
        Action: z.literal('DescribeAlarmHistory'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAlarmHistory: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAlarmHistory'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
