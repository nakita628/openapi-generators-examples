import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      jobName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240))),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      JobNames: v.optional(
        v.pipe(
          v.pipe(v.array(JobNameSchema), v.maxLength(50)),
          v.description('The name or names of one or more jobs to be run.'),
        ),
      ),
      CronExpression: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Metadata tags to apply to this schedule.'),
        ),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        ),
      ),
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
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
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
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      JobNames: v.optional(
        v.pipe(
          v.pipe(v.array(JobNameSchema), v.maxLength(50)),
          v.description('The name or names of one or more jobs to be run for this schedule.'),
        ),
      ),
      CronExpression: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
        ),
      ),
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
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
  .output(DeleteScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
