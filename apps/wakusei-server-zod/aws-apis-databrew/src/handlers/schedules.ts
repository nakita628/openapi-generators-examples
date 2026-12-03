import { os } from '@orpc/server'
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

export const getSchedules = os
  .route({
    method: 'GET',
    path: '/schedules',
    description: 'Lists the DataBrew schedules that are defined.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      jobName: z.string().min(1).max(240).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().min(1).max(2000).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListSchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchedules = os
  .route({
    method: 'POST',
    path: '/schedules',
    description:
      'Creates a new schedule for one or more DataBrew jobs. Jobs can be run at a specific date and time, or at regular intervals.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchedulesName = os
  .route({
    method: 'GET',
    path: '/schedules/{name}',
    description: 'Returns the definition of a specific DataBrew schedule.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(255) }))
  .output(DescribeScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSchedulesName = os
  .route({
    method: 'PUT',
    path: '/schedules/{name}',
    description: 'Modifies the definition of an existing DataBrew schedule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string().min(1).max(255),
      JobNames: z
        .array(JobNameSchema)
        .max(50)
        .meta({ description: 'The name or names of one or more jobs to be run for this schedule.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSchedulesName = os
  .route({
    method: 'DELETE',
    path: '/schedules/{name}',
    description: 'Deletes the specified DataBrew schedule.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(255) }))
  .output(DeleteScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
