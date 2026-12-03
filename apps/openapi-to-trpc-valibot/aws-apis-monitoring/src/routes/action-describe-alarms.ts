import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AlarmNameSchema, AlarmTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAlarmsRouter = t.router({
  getActionDescribeAlarms: t.procedure
    .input(
      v.object({
        AlarmNames: v.optional(v.pipe(v.array(AlarmNameSchema), v.maxLength(100))),
        AlarmNamePrefix: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        AlarmTypes: v.optional(v.array(AlarmTypeSchema)),
        ChildrenOfAlarmName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        ParentsOfAlarmName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        StateValue: v.optional(v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA'])),
        ActionPrefix: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAlarms'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAlarms: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAlarms'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
