import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PauseClusterMessageSchema,
  ResizeClusterMessageSchema,
  ResumeClusterMessageSchema,
} from '../components'

export const getActionModifyScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyScheduledAction',
    description: 'Modifies a scheduled action. ',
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
        })
        .exactOptional(),
      Schedule: z.string().max(2147483647).exactOptional(),
      IamRole: z.string().max(2147483647).exactOptional(),
      ScheduledActionDescription: z.string().max(2147483647).exactOptional(),
      StartTime: z.iso.datetime({ offset: true }).exactOptional(),
      EndTime: z.iso.datetime({ offset: true }).exactOptional(),
      Enable: z.stringbool().exactOptional(),
      Action: z.literal('ModifyScheduledAction'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyScheduledAction = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyScheduledAction',
    description: 'Modifies a scheduled action. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyScheduledAction'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
