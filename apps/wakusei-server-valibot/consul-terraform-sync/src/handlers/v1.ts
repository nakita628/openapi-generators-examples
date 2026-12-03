import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ClusterStatusResponseSchema,
  HealthCheckResponseSchema,
  TaskDeleteResponseSchema,
  TaskResponseSchema,
  TaskSchema,
  TasksResponseSchema,
} from '../components'

export const getV1StatusCluster = os
  .route({
    method: 'GET',
    path: '/v1/status/cluster',
    tags: ['status', 'enterprise'],
    summary: 'Gets cluster status when CTS is configured with high availability',
    description:
      'CTS Enterprise Only. Checks the current status of the CTS cluster and returns a list of cluster members and their associated metadata',
    successDescription: 'Status of cluster members',
  })
  .output(ClusterStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Health = os
  .route({
    method: 'GET',
    path: '/v1/health',
    tags: ['health'],
    summary: 'Gets health status',
    description: 'Checks the health of CTS',
    successDescription: 'CTS is healthy',
  })
  .output(HealthCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tasks = os
  .route({
    method: 'GET',
    path: '/v1/tasks',
    tags: ['tasks'],
    summary: 'Gets all tasks',
    description: 'Retrieves information for all tasks',
    successDescription: 'Tasks retrieved',
  })
  .output(TasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Tasks = os
  .route({
    method: 'POST',
    path: '/v1/tasks',
    tags: ['tasks'],
    summary: 'Creates a new task',
    description: 'Creates a new task\n',
    successDescription: 'Task response with inspection, task not created',
  })
  .input(v.object({ run: v.optional(v.picklist(['now', 'inspect'])), task: TaskSchema }))
  .output(TaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TasksName = os
  .route({
    method: 'GET',
    path: '/v1/tasks/{name}',
    tags: ['tasks'],
    summary: 'Gets a task by name',
    description: 'Retrieves information for a single task based on the name provided',
    successDescription: 'Task retrieved',
  })
  .input(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['taskA'] })) }))
  .output(TaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TasksName = os
  .route({
    method: 'DELETE',
    path: '/v1/tasks/{name}',
    tags: ['tasks'],
    summary: 'Marks a task for deletion',
    description:
      'Marks a single task for deletion based on the name provided. The task will be\ndeleted once it is not running.\n',
    successStatus: 202,
    successDescription: 'Task marked for deletion',
  })
  .input(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['taskA'] })) }))
  .output(TaskDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
