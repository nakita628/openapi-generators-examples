import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CancelQuantumTaskResponseSchema,
  CreateQuantumTaskResponseSchema,
  GetQuantumTaskResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const quantumTaskRouter = t.router({
  putQuantumTaskQuantumTaskArnCancel: t.procedure
    .input(
      z.object({
        quantumTaskArn: z.string().min(1).max(256),
        clientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The client token associated with the request.' }),
      }),
    )
    .output(CancelQuantumTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuantumTask: t.procedure
    .input(
      z.object({
        action: z.string().meta({ description: 'The action associated with the task.' }),
        clientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The client token associated with the request.' }),
        deviceArn: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The ARN of the device to run the task on.' }),
        deviceParameters: z
          .string()
          .min(1)
          .max(48000)
          .meta({ description: 'The parameters for the device to run the task on.' })
          .exactOptional(),
        jobToken: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              'The token for an Amazon Braket job that associates it with the quantum task.',
          })
          .exactOptional(),
        outputS3Bucket: z
          .string()
          .min(3)
          .max(63)
          .meta({ description: 'The S3 bucket to store task result files in.' }),
        outputS3KeyPrefix: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'The key prefix for the location in the S3 bucket to store task results in.',
          }),
        shots: z.int().min(0).meta({ description: 'The number of shots to use for the task.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: "Tags to be added to the quantum task you're creating." })
          .exactOptional(),
      }),
    )
    .output(CreateQuantumTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuantumTaskQuantumTaskArn: t.procedure
    .input(z.object({ quantumTaskArn: z.string().min(1).max(256) }))
    .output(GetQuantumTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
