import { os } from '@orpc/server'
import * as z from 'zod'
import { ScheduledActionFilterSchema } from '../components'

export const getActionDescribeScheduledActions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScheduledActions',
    description: 'Describes properties of scheduled actions. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ScheduledActionName: z.string().max(2147483647).exactOptional(),
      TargetActionType: z.enum(['ResizeCluster', 'PauseCluster', 'ResumeCluster']).exactOptional(),
      StartTime: z.iso.datetime({ offset: true }).exactOptional(),
      EndTime: z.iso.datetime({ offset: true }).exactOptional(),
      Active: z.stringbool().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ScheduledActionFilterSchema, z.any())),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('DescribeScheduledActions'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeScheduledActions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeScheduledActions',
    description: 'Describes properties of scheduled actions. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeScheduledActions'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
