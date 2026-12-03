import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      taskId: type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
    }),
  )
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
    type({
      taskId: type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      reportType: type("'ERRORS' | 'RESULTS'"),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'status?': type("'InProgress' | 'Completed' | 'Failed' | 'Cancelled' | 'Cancelling'"),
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
    type({
      templateBody: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The provisioning template.'),
      inputFileBucket: type('string')
        .and(/[a-zA-Z0-9._-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The S3 bucket that contains the input file.'),
      inputFileKey: type('string')
        .and(/[a-zA-Z0-9!_.*'()-\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
        ),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The IAM role ARN that grants permission the input file.'),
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
  .input(
    type({
      taskId: type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
    }),
  )
  .output(StopThingRegistrationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
