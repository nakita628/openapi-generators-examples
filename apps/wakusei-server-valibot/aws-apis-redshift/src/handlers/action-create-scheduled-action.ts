import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ScheduledActionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      TargetAction: v.pipe(
        v.partial(
          v.object({
            ResizeCluster: v.intersect([
              ResizeClusterMessageSchema,
              v.pipe(
                v.any(),
                v.description('An action that runs a <code>ResizeCluster</code> API operation. '),
              ),
            ]),
            PauseCluster: v.intersect([
              PauseClusterMessageSchema,
              v.pipe(
                v.any(),
                v.description('An action that runs a <code>PauseCluster</code> API operation. '),
              ),
            ]),
            ResumeCluster: v.intersect([
              ResumeClusterMessageSchema,
              v.pipe(
                v.any(),
                v.description('An action that runs a <code>ResumeCluster</code> API operation. '),
              ),
            ]),
          }),
        ),
        v.description(
          'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
        ),
      ),
      Schedule: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      IamRole: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      ScheduledActionDescription: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      StartTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      EndTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Enable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateScheduledAction'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('CreateScheduledAction'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
