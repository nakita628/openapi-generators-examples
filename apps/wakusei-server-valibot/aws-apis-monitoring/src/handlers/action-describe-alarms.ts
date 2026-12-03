import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AlarmNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AlarmNameSchema),
          v.maxLength(100),
        ),
      ),
      AlarmNamePrefix: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      AlarmTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AlarmTypeSchema),
        ),
      ),
      ChildrenOfAlarmName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      ParentsOfAlarmName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      StateValue: v.optional(v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA'])),
      ActionPrefix: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeAlarms'),
      Version: v.literal('2010-08-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeAlarms'),
      Version: v.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
