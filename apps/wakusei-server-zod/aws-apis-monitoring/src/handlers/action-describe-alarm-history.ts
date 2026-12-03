import { os } from '@orpc/server'
import * as z from 'zod'
import { AlarmTypeSchema } from '../components'

export const getActionDescribeAlarmHistory = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAlarmHistory',
    description:
      "<p>Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned.</p> <p>CloudWatch retains the history of an alarm even if you delete the alarm.</p> <p>To use this operation and return information about a composite alarm, you must be signed on with the <code>cloudwatch:DescribeAlarmHistory</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarmHistory</code> permission has a narrower scope.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      AlarmName: z.string().min(1).max(255).exactOptional(),
      AlarmTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AlarmTypeSchema),
        )
        .exactOptional(),
      HistoryItemType: z.enum(['ConfigurationUpdate', 'StateUpdate', 'Action']).exactOptional(),
      StartDate: z.iso.datetime({ offset: true }).exactOptional(),
      EndDate: z.iso.datetime({ offset: true }).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      ScanBy: z.enum(['TimestampDescending', 'TimestampAscending']).exactOptional(),
      Action: z.literal('DescribeAlarmHistory'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAlarmHistory = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAlarmHistory',
    description:
      "<p>Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned.</p> <p>CloudWatch retains the history of an alarm even if you delete the alarm.</p> <p>To use this operation and return information about a composite alarm, you must be signed on with the <code>cloudwatch:DescribeAlarmHistory</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarmHistory</code> permission has a narrower scope.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeAlarmHistory'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
