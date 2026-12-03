import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PauseClusterMessageSchema,
  ResizeClusterMessageSchema,
  ResumeClusterMessageSchema,
} from '../components'

export const getActionCreateScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=CreateScheduledAction',
    description:
      'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ScheduledActionName: z.string().max(2147483647),
      TargetAction: z
        .object({
          ResizeCluster: z
            .intersection(
              ResizeClusterMessageSchema,
              z
                .any()
                .meta({
                  description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
                }),
            )
            .exactOptional(),
          PauseCluster: z
            .intersection(
              PauseClusterMessageSchema,
              z
                .any()
                .meta({
                  description: 'An action that runs a <code>PauseCluster</code> API operation. ',
                }),
            )
            .exactOptional(),
          ResumeCluster: z
            .intersection(
              ResumeClusterMessageSchema,
              z
                .any()
                .meta({
                  description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
        }),
      Schedule: z.string().max(2147483647),
      IamRole: z.string().max(2147483647),
      ScheduledActionDescription: z.string().max(2147483647).exactOptional(),
      StartTime: z.iso.datetime({ offset: true }).exactOptional(),
      EndTime: z.iso.datetime({ offset: true }).exactOptional(),
      Enable: z.stringbool().exactOptional(),
      Action: z.literal('CreateScheduledAction'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateScheduledAction = os
  .route({
    method: 'POST',
    path: '/#Action=CreateScheduledAction',
    description:
      'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateScheduledAction'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
