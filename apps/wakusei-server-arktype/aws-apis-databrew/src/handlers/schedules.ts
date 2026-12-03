import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'jobName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      'JobNames?': type(type(JobNameSchema).array())
        .and(type('unknown[] <= 50'))
        .describe('The name or names of one or more jobs to be run.'),
      CronExpression: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'Metadata tags to apply to this schedule.',
      ),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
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
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'JobNames?': type(type(JobNameSchema).array())
        .and(type('unknown[] <= 50'))
        .describe('The name or names of one or more jobs to be run for this schedule.'),
      CronExpression: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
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
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DeleteScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
