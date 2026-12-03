import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PublicTaskSeriesResponseSchema,
  PublicTaskSeriesSchema,
  StartTaskSeriesBodySchema,
} from '../components'

export const postCrmTaskSeries202609 = os
  .route({
    method: 'POST',
    path: '/crm/task-series/2026-09',
    tags: ['Advanced'],
    summary: 'Create',
    description:
      'Create a new task series in the HubSpot CRM. This endpoint allows you to start a series of tasks by providing the necessary properties and series details. It is useful for automating repetitive task sequences within your CRM workflows.',
    successDescription: 'successful operation',
  })
  .input(StartTaskSeriesBodySchema)
  .output(PublicTaskSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmTaskSeries202609TaskId = os
  .route({
    method: 'GET',
    path: '/crm/task-series/2026-09/{taskId}',
    tags: ['Basic'],
    summary: 'Retrieve task series',
    description:
      "Retrieve details of a specific task series using its unique identifier. This endpoint allows you to access the properties and series information associated with the specified taskId. It's useful for obtaining detailed information about a task series, including any custom properties.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(PublicTaskSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmTaskSeries202609TaskId = os
  .route({
    method: 'DELETE',
    path: '/crm/task-series/2026-09/{taskId}',
    tags: ['Basic'],
    summary: 'Delete',
    description:
      'Delete a specific task series in your HubSpot account using its unique identifier. This operation permanently removes the task series, and it cannot be undone. Ensure that you have the necessary permissions to perform this action.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmTaskSeries202609TaskId = os
  .route({
    method: 'PATCH',
    path: '/crm/task-series/2026-09/{taskId}',
    tags: ['Basic'],
    summary: 'Update task series',
    description:
      'Update the details of a specific task series in your HubSpot account. This endpoint allows you to modify properties and series configurations for the task identified by the taskId. Use this to adjust task scheduling or update task-related information.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'properties?': type({ '[string]': 'string' }).describe(
        'A map of additional property names to their values, represented as key-value pairs where both keys and values are strings.',
      ),
      'series?': PublicTaskSeriesSchema,
    }),
  )
  .output(PublicTaskSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
