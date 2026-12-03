import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
  EdgejobsEdgeJobFileResponseSchema,
  EdgejobsFileResponseSchema,
  EdgejobsTaskContainerSchema,
  PortainerEdgeGroupSchema,
  PortainerEdgeJobSchema,
} from '../components'

export const getEdgeJobs = os
  .route({
    method: 'GET',
    path: '/edge_jobs',
    tags: ['edge_jobs'],
    summary: 'Fetch EdgeJobs list',
    description: '**Access policy**: administrator',
  })
  .output(v.array(PortainerEdgeJobSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeJobsId = os
  .route({
    method: 'GET',
    path: '/edge_jobs/{id}',
    tags: ['edge_jobs'],
    summary: 'Inspect an EdgeJob',
    description: '**Access policy**: administrator',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PortainerEdgeJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEdgeJobsId = os
  .route({
    method: 'PUT',
    path: '/edge_jobs/{id}',
    tags: ['edge_jobs'],
    summary: 'Update an EdgeJob',
    description: '**Access policy**: administrator',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      CronExpression: v.optional(v.string()),
      EdgeGroups: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      Endpoints: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      FileContent: v.optional(v.string()),
      Name: v.optional(v.string()),
      Recurring: v.optional(v.boolean()),
    }),
  )
  .output(PortainerEdgeJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEdgeJobsId = os
  .route({
    method: 'DELETE',
    path: '/edge_jobs/{id}',
    tags: ['edge_jobs'],
    summary: 'Delete an EdgeJob',
    description: '**Access policy**: administrator',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeJobsIdFile = os
  .route({
    method: 'GET',
    path: '/edge_jobs/{id}/file',
    tags: ['edge_jobs'],
    summary: 'Fetch a file of an EdgeJob',
    description: '**Access policy**: administrator',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EdgejobsEdgeJobFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeJobsIdTasks = os
  .route({
    method: 'GET',
    path: '/edge_jobs/{id}/tasks',
    tags: ['edge_jobs'],
    summary: 'Fetch the list of tasks on an EdgeJob',
    description: '**Access policy**: administrator',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(EdgejobsTaskContainerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeJobsIdTasksTaskIDLogs = os
  .route({
    method: 'GET',
    path: '/edge_jobs/{id}/tasks/{taskID}/logs',
    tags: ['edge_jobs'],
    summary: 'Fetch the log for a specifc task on an EdgeJob',
    description: '**Access policy**: administrator',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      taskID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EdgejobsFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeJobsIdTasksTaskIDLogs = os
  .route({
    method: 'POST',
    path: '/edge_jobs/{id}/tasks/{taskID}/logs',
    tags: ['edge_jobs'],
    summary: 'Collect the log for a specifc task on an EdgeJob',
    description: '**Access policy**: administrator',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      taskID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEdgeJobsIdTasksTaskIDLogs = os
  .route({
    method: 'DELETE',
    path: '/edge_jobs/{id}/tasks/{taskID}/logs',
    tags: ['edge_jobs'],
    summary: 'Clear the log for a specifc task on an EdgeJob',
    description: '**Access policy**: administrator',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      taskID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeJobsCreateFile = os
  .route({
    method: 'POST',
    path: '/edge_jobs/create/file',
    tags: ['edge_jobs'],
    summary: 'Create an EdgeJob from a file',
    description: '**Access policy**: administrator',
  })
  .output(PortainerEdgeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeJobsCreateString = os
  .route({
    method: 'POST',
    path: '/edge_jobs/create/string',
    tags: ['edge_jobs'],
    summary: 'Create an EdgeJob from a text',
    description: '**Access policy**: administrator',
  })
  .input(EdgejobsEdgeJobCreateFromFileContentPayloadSchema)
  .output(PortainerEdgeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
