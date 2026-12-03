import { os } from '@orpc/server'
import * as z from 'zod'
import { AlarmNameSchema, AlarmTypeSchema } from '../components'

export const getActionDescribeAlarms = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAlarms',
    description:
      "<p>Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action.</p> <p>To use this operation and return information about composite alarms, you must be signed on with the <code>cloudwatch:DescribeAlarms</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarms</code> permission has a narrower scope.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      AlarmNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AlarmNameSchema).max(100),
        )
        .exactOptional(),
      AlarmNamePrefix: z.string().min(1).max(255).exactOptional(),
      AlarmTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AlarmTypeSchema),
        )
        .exactOptional(),
      ChildrenOfAlarmName: z.string().min(1).max(255).exactOptional(),
      ParentsOfAlarmName: z.string().min(1).max(255).exactOptional(),
      StateValue: z.enum(['OK', 'ALARM', 'INSUFFICIENT_DATA']).exactOptional(),
      ActionPrefix: z.string().min(1).max(1024).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeAlarms'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAlarms = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAlarms',
    description:
      "<p>Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action.</p> <p>To use this operation and return information about composite alarms, you must be signed on with the <code>cloudwatch:DescribeAlarms</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarms</code> permission has a narrower scope.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeAlarms'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
