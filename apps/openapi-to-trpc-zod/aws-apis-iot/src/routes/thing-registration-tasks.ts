import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeThingRegistrationTaskResponseSchema,
  ListThingRegistrationTaskReportsResponseSchema,
  ListThingRegistrationTasksResponseSchema,
  StartThingRegistrationTaskResponseSchema,
  StopThingRegistrationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const thingRegistrationTasksRouter = t.router({
  getThingRegistrationTasksTaskId: t.procedure
    .input(z.object({ taskId: z.string().max(40) }))
    .output(DescribeThingRegistrationTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingRegistrationTasksTaskIdReportsReportType: t.procedure
    .input(
      z.object({
        taskId: z.string().max(40),
        reportType: z.enum(['ERRORS', 'RESULTS']),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListThingRegistrationTaskReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingRegistrationTasks: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        status: z
          .enum(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling'])
          .exactOptional(),
      }),
    )
    .output(ListThingRegistrationTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingRegistrationTasks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingRegistrationTasksTaskIdCancel: t.procedure
    .input(z.object({ taskId: z.string().max(40) }))
    .output(StopThingRegistrationTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
