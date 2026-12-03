import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AlarmNameSchema, AlarmTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAlarmsRouter = t.router({
  getActionDescribeAlarms: t.procedure
    .input(
      z.object({
        AlarmNames: z.array(AlarmNameSchema).max(100).exactOptional(),
        AlarmNamePrefix: z.string().min(1).max(255).exactOptional(),
        AlarmTypes: z.array(AlarmTypeSchema).exactOptional(),
        ChildrenOfAlarmName: z.string().min(1).max(255).exactOptional(),
        ParentsOfAlarmName: z.string().min(1).max(255).exactOptional(),
        StateValue: z.enum(['OK', 'ALARM', 'INSUFFICIENT_DATA']).exactOptional(),
        ActionPrefix: z.string().min(1).max(1024).exactOptional(),
        MaxRecords: z.int().min(1).max(100).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAlarms'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAlarms: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAlarms'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
