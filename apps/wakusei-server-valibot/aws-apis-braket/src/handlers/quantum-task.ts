import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      quantumTaskArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The client token associated with the request.'),
      ),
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
    v.object({
      action: v.pipe(v.string(), v.description('The action associated with the task.')),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The client token associated with the request.'),
      ),
      deviceArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The ARN of the device to run the task on.'),
      ),
      deviceParameters: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(48000)),
          v.description('The parameters for the device to run the task on.'),
        ),
      ),
      jobToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'The token for an Amazon Braket job that associates it with the quantum task.',
          ),
        ),
      ),
      outputS3Bucket: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63)),
        v.description('The S3 bucket to store task result files in.'),
      ),
      outputS3KeyPrefix: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The key prefix for the location in the S3 bucket to store task results in.'),
      ),
      shots: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of shots to use for the task.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description("Tags to be added to the quantum task you're creating."),
        ),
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
  .input(v.object({ quantumTaskArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }))
  .output(GetQuantumTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
