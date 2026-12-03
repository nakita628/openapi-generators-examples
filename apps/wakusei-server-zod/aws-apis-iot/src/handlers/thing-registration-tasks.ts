import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeThingRegistrationTaskResponseSchema,
  ListThingRegistrationTaskReportsResponseSchema,
  ListThingRegistrationTasksResponseSchema,
  StartThingRegistrationTaskResponseSchema,
  StopThingRegistrationTaskResponseSchema,
} from '../components'

export const getThingRegistrationTasksTaskId = os
  .route({
    method: 'GET',
    path: '/thing-registration-tasks/{taskId}',
    description:
      '<p>Describes a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingRegistrationTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ taskId: z.string().max(40) }))
  .output(DescribeThingRegistrationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingRegistrationTasksTaskIdReportsReportType = os
  .route({
    method: 'GET',
    path: '/thing-registration-tasks/{taskId}/reports#reportType',
    description: 'Information about the thing registration tasks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      taskId: z.string().max(40),
      reportType: z.enum(['ERRORS', 'RESULTS']),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListThingRegistrationTaskReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingRegistrationTasks = os
  .route({
    method: 'GET',
    path: '/thing-registration-tasks',
    description:
      '<p>List bulk thing provisioning tasks.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingRegistrationTasks</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      status: z
        .enum(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling'])
        .exactOptional(),
    }),
  )
  .output(ListThingRegistrationTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postThingRegistrationTasks = os
  .route({
    method: 'POST',
    path: '/thing-registration-tasks',
    description:
      '<p>Creates a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartThingRegistrationTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      templateBody: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(10240)
        .meta({ description: 'The provisioning template.' }),
      inputFileBucket: z
        .string()
        .regex(/[a-zA-Z0-9._-]+/)
        .min(3)
        .max(256)
        .meta({ description: 'The S3 bucket that contains the input file.' }),
      inputFileKey: z
        .string()
        .regex(/[a-zA-Z0-9!_.*'()-\/]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
        }),
      roleArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'The IAM role ARN that grants permission the input file.' }),
    }),
  )
  .output(StartThingRegistrationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putThingRegistrationTasksTaskIdCancel = os
  .route({
    method: 'PUT',
    path: '/thing-registration-tasks/{taskId}/cancel',
    description:
      '<p>Cancels a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StopThingRegistrationTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ taskId: z.string().max(40) }))
  .output(StopThingRegistrationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
