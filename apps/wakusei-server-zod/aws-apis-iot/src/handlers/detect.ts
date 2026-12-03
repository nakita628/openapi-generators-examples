import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BehaviorNameSchema,
  CancelDetectMitigationActionsTaskResponseSchema,
  DescribeDetectMitigationActionsTaskResponseSchema,
  ListDetectMitigationActionsExecutionsResponseSchema,
  ListDetectMitigationActionsTasksResponseSchema,
  MitigationActionNameSchema,
  SecurityProfileNameSchema,
  StartDetectMitigationActionsTaskResponseSchema,
  TargetViolationIdsForDetectMitigationActionsSchema,
  TimestampSchema,
} from '../components'

export const putDetectMitigationactionsTasksTaskIdCancel = os
  .route({
    method: 'PUT',
    path: '/detect/mitigationactions/tasks/{taskId}/cancel',
    description:
      '<p> Cancels a Device Defender ML Detect mitigation action. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelDetectMitigationActionsTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      taskId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
    }),
  )
  .output(CancelDetectMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectMitigationactionsTasksTaskId = os
  .route({
    method: 'GET',
    path: '/detect/mitigationactions/tasks/{taskId}',
    description:
      '<p> Gets information about a Device Defender ML Detect mitigation action. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDetectMitigationActionsTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      taskId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
    }),
  )
  .output(DescribeDetectMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDetectMitigationactionsTasksTaskId = os
  .route({
    method: 'PUT',
    path: '/detect/mitigationactions/tasks/{taskId}',
    description:
      '<p> Starts a Device Defender ML Detect mitigation actions task. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartDetectMitigationActionsTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      taskId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
      target: z
        .object({
          violationIds: z
            .intersection(
              TargetViolationIdsForDetectMitigationActionsSchema,
              z.any().meta({ description: ' The unique identifiers of the violations. ' }),
            )
            .exactOptional(),
          securityProfileName: z
            .intersection(
              SecurityProfileNameSchema,
              z.any().meta({ description: ' The name of the security profile. ' }),
            )
            .exactOptional(),
          behaviorName: z
            .intersection(
              BehaviorNameSchema,
              z.any().meta({ description: ' The name of the behavior. ' }),
            )
            .exactOptional(),
        })
        .meta({ description: ' The target of a mitigation action task. ' }),
      actions: z
        .array(MitigationActionNameSchema)
        .min(1)
        .max(5)
        .meta({
          description: ' The actions to be performed when a device has unexpected behavior. ',
        }),
      violationEventOccurrenceRange: z
        .object({
          startTime: z
            .intersection(
              TimestampSchema,
              z
                .any()
                .meta({
                  description:
                    ' The start date and time of a time period in which violation events occurred. ',
                }),
            )
            .exactOptional(),
          endTime: z
            .intersection(
              TimestampSchema,
              z
                .any()
                .meta({
                  description:
                    ' The end date and time of a time period in which violation events occurred. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: ' Specifies the time period of which violation events occurred between. ',
        })
        .exactOptional(),
      includeOnlyActiveViolations: z
        .boolean()
        .meta({ description: ' Specifies to list only active violations. ' })
        .exactOptional(),
      includeSuppressedAlerts: z
        .boolean()
        .meta({ description: ' Specifies to include suppressed alerts. ' })
        .exactOptional(),
      clientRequestToken: z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
        }),
    }),
  )
  .output(StartDetectMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectMitigationactionsExecutions = os
  .route({
    method: 'GET',
    path: '/detect/mitigationactions/executions',
    description:
      '<p> Lists mitigation actions executions for a Device Defender ML Detect Security Profile. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDetectMitigationActionsExecutions</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      taskId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      violationId: z
        .string()
        .regex(/[a-zA-Z0-9\-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      thingName: z.string().min(1).max(128).exactOptional(),
      startTime: z.iso.datetime({ offset: true }).exactOptional(),
      endTime: z.iso.datetime({ offset: true }).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListDetectMitigationActionsExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectMitigationactionsTasksStartTimeEndTime = os
  .route({
    method: 'GET',
    path: '/detect/mitigationactions/tasks#startTime&endTime',
    description:
      '<p> List of Device Defender ML Detect mitigation actions tasks. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDetectMitigationActionsTasks</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      startTime: z.iso.datetime({ offset: true }),
      endTime: z.iso.datetime({ offset: true }),
    }),
  )
  .output(ListDetectMitigationActionsTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
