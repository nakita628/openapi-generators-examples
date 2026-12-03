import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(PortainerEdgeJobSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      CronExpression: z.string().exactOptional(),
      EdgeGroups: z.array(z.int()).exactOptional(),
      Endpoints: z.array(z.int()).exactOptional(),
      FileContent: z.string().exactOptional(),
      Name: z.string().exactOptional(),
      Recurring: z.boolean().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(EdgejobsTaskContainerSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      taskID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      taskID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      taskID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
