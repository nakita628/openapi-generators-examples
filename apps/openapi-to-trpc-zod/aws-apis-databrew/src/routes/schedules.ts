import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateScheduleResponseSchema,
  DeleteScheduleResponseSchema,
  DescribeScheduleResponseSchema,
  JobNameSchema,
  ListSchedulesResponseSchema,
  TagValueSchema,
  UpdateScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      z.object({
        jobName: z.string().min(1).max(240).exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchedules: t.procedure
    .input(
      z.object({
        JobNames: z
          .array(JobNameSchema)
          .max(50)
          .meta({ description: 'The name or names of one or more jobs to be run.' })
          .exactOptional(),
        CronExpression: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this schedule.' })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
      }),
    )
    .output(CreateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesName: t.procedure
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DescribeScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSchedulesName: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        JobNames: z
          .array(JobNameSchema)
          .max(50)
          .meta({
            description: 'The name or names of one or more jobs to be run for this schedule.',
          })
          .exactOptional(),
        CronExpression: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          }),
      }),
    )
    .output(UpdateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchedulesName: t.procedure
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DeleteScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
