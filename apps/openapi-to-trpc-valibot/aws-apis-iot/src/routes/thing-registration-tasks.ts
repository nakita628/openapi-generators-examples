import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ taskId: v.pipe(v.string(), v.maxCodePoints(40)) }))
    .output(DescribeThingRegistrationTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingRegistrationTasksTaskIdReportsReportType: t.procedure
    .input(
      v.object({
        taskId: v.pipe(v.string(), v.maxCodePoints(40)),
        reportType: v.picklist(['ERRORS', 'RESULTS']),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListThingRegistrationTaskReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingRegistrationTasks: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          status: v.picklist(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling']),
        }),
      ),
    )
    .output(ListThingRegistrationTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingRegistrationTasks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingRegistrationTasksTaskIdCancel: t.procedure
    .input(v.object({ taskId: v.pipe(v.string(), v.maxCodePoints(40)) }))
    .output(StopThingRegistrationTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
