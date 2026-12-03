import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ taskId: v.pipe(v.string(), v.maxCodePoints(40)) }))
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
    v.object({
      taskId: v.pipe(v.string(), v.maxCodePoints(40)),
      reportType: v.picklist(['ERRORS', 'RESULTS']),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      status: v.optional(
        v.picklist(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling']),
      ),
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
    v.object({
      templateBody: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
        v.description('The provisioning template.'),
      ),
      inputFileBucket: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9._-]+/), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description('The S3 bucket that contains the input file.'),
      ),
      inputFileKey: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9!_.*'()-\/]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
        ),
      ),
      roleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The IAM role ARN that grants permission the input file.'),
      ),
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
  .input(v.object({ taskId: v.pipe(v.string(), v.maxCodePoints(40)) }))
  .output(StopThingRegistrationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
