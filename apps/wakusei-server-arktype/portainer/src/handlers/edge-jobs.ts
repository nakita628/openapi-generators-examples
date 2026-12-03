import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(PortainerEdgeJobSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CronExpression?': type('string'),
      'EdgeGroups?': type('number.integer[]'),
      'Endpoints?': type('number.integer[]'),
      'FileContent?': type('string'),
      'Name?': type('string'),
      'Recurring?': type('boolean'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(EdgejobsTaskContainerSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      taskID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      taskID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      taskID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
