import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      taskId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      taskId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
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
    z.object({
      taskId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      properties: z
        .record(z.string(), z.string().meta({ examples: [null] }))
        .meta({
          description:
            'A map of additional property names to their values, represented as key-value pairs where both keys and values are strings.',
          examples: [null],
        })
        .exactOptional(),
      series: PublicTaskSeriesSchema.exactOptional(),
    }),
  )
  .output(PublicTaskSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
