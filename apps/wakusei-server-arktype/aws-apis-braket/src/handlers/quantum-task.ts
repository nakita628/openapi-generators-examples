import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CancelQuantumTaskResponseSchema,
  CreateQuantumTaskResponseSchema,
  GetQuantumTaskResponseSchema,
  StringSchema,
} from '../components'

export const putQuantumTaskQuantumTaskArnCancel = os
  .route({
    method: 'PUT',
    path: '/quantum-task/{quantumTaskArn}/cancel',
    description: 'Cancels the specified task.',
    successDescription: 'Success',
  })
  .input(
    type({
      quantumTaskArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The client token associated with the request.'),
    }),
  )
  .output(CancelQuantumTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuantumTask = os
  .route({
    method: 'POST',
    path: '/quantum-task',
    description: 'Creates a quantum task.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      action: type('string').describe('The action associated with the task.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The client token associated with the request.'),
      deviceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the device to run the task on.'),
      'deviceParameters?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 48000 || ctx.mustBe('at most 48000 characters'))
        .describe('The parameters for the device to run the task on.'),
      'jobToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The token for an Amazon Braket job that associates it with the quantum task.'),
      outputS3Bucket: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The S3 bucket to store task result files in.'),
      outputS3KeyPrefix: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The key prefix for the location in the S3 bucket to store task results in.'),
      shots: type('number.integer >= 0').describe('The number of shots to use for the task.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        "Tags to be added to the quantum task you're creating.",
      ),
    }),
  )
  .output(CreateQuantumTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuantumTaskQuantumTaskArn = os
  .route({
    method: 'GET',
    path: '/quantum-task/{quantumTaskArn}',
    description: 'Retrieves the specified quantum task.',
    successDescription: 'Success',
  })
  .input(
    type({
      quantumTaskArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(GetQuantumTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
