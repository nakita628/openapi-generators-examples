import { os } from '@orpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionDescribeScheduledActions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScheduledActions',
    description:
      "<p>Gets information about the scheduled actions that haven't run or that have not reached their end time.</p> <p>To describe the scaling activities for scheduled actions that have already run, call the <a>DescribeScalingActivities</a> API.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
      ScheduledActionNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen255Schema),
        )
        .exactOptional(),
      StartTime: z.iso.datetime({ offset: true }).exactOptional(),
      EndTime: z.iso.datetime({ offset: true }).exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('DescribeScheduledActions'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeScheduledActions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeScheduledActions',
    description:
      "<p>Gets information about the scheduled actions that haven't run or that have not reached their end time.</p> <p>To describe the scaling activities for scheduled actions that have already run, call the <a>DescribeScalingActivities</a> API.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeScheduledActions'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
