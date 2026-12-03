import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  LogsSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RunSchema,
  RunsSchema,
  TaskCreateRequestSchema,
  TaskSchema,
  TaskStatusTypeSchema,
  TasksSchema,
} from '../components'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'List all tasks',
    successDescription: 'A list of tasks',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      after: z.string().exactOptional(),
      user: z.string().exactOptional(),
      org: z.string().exactOptional(),
      orgID: z.string().exactOptional(),
      status: z.enum(['active', 'inactive']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(TasksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasks = os
  .route({
    method: 'POST',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Create a new task',
    successStatus: 201,
    successDescription: 'Task created',
  })
  .input(TaskCreateRequestSchema)
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskID = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}',
    tags: ['Tasks'],
    summary: 'Retrieve a task',
    successDescription: 'Task details',
  })
  .input(z.object({ taskID: z.string() }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}',
    tags: ['Tasks'],
    summary: 'Delete a task',
    description: 'Deletes a task and all associated records',
    successStatus: 204,
    successDescription: 'Task deleted',
  })
  .input(z.object({ taskID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksTaskID = os
  .route({
    method: 'PATCH',
    path: '/tasks/{taskID}',
    tags: ['Tasks'],
    summary: 'Update a task',
    description: 'Update a task. This will cancel all queued runs.',
    successDescription: 'Task updated',
  })
  .input(
    z.object({
      taskID: z.string(),
      cron: z
        .string()
        .meta({ description: "Override the 'cron' option in the flux script." })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'An optional description of the task.' })
        .exactOptional(),
      every: z
        .string()
        .meta({ description: "Override the 'every' option in the flux script." })
        .exactOptional(),
      flux: z
        .string()
        .meta({ description: 'The Flux script to run for this task.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: "Override the 'name' option in the flux script." })
        .exactOptional(),
      offset: z
        .string()
        .meta({ description: "Override the 'offset' option in the flux script." })
        .exactOptional(),
      status: TaskStatusTypeSchema.exactOptional(),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDLabels = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/labels',
    tags: ['Tasks'],
    summary: 'List all labels for a task',
    successDescription: 'A list of all labels for a task',
  })
  .input(z.object({ taskID: z.string() }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDLabels = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/labels',
    tags: ['Tasks'],
    summary: 'Add a label to a task',
    successStatus: 201,
    successDescription: 'A list of all labels for a task',
  })
  .input(z.object({ taskID: z.string(), labelID: z.string().exactOptional() }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}/labels/{labelID}',
    tags: ['Tasks'],
    summary: 'Delete a label from a task',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(z.object({ taskID: z.string(), labelID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDLogs = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/logs',
    tags: ['Tasks'],
    summary: 'Retrieve all logs for a task',
    successDescription: 'All logs for a task',
  })
  .input(z.object({ taskID: z.string() }))
  .output(LogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDMembers = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/members',
    tags: ['Tasks'],
    summary: 'List all task members',
    successDescription: 'A list of users who have member privileges for a task',
  })
  .input(z.object({ taskID: z.string() }))
  .output(ResourceMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDMembers = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/members',
    tags: ['Tasks'],
    summary: 'Add a member to a task',
    successStatus: 201,
    successDescription: 'Added to task members',
  })
  .input(z.object({ taskID: z.string(), id: z.string(), name: z.string().exactOptional() }))
  .output(ResourceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskIDMembersUserID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}/members/{userID}',
    tags: ['Tasks'],
    summary: 'Remove a member from a task',
    successStatus: 204,
    successDescription: 'Member removed',
  })
  .input(z.object({ userID: z.string(), taskID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDOwners = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/owners',
    tags: ['Tasks'],
    summary: 'List all owners of a task',
    successDescription: 'A list of users who have owner privileges for a task',
  })
  .input(z.object({ taskID: z.string() }))
  .output(ResourceOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDOwners = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/owners',
    tags: ['Tasks'],
    summary: 'Add an owner to a task',
    successStatus: 201,
    successDescription: 'Added to task owners',
  })
  .input(z.object({ taskID: z.string(), id: z.string(), name: z.string().exactOptional() }))
  .output(ResourceOwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskIDOwnersUserID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}/owners/{userID}',
    tags: ['Tasks'],
    summary: 'Remove an owner from a task',
    successStatus: 204,
    successDescription: 'Owner removed',
  })
  .input(z.object({ userID: z.string(), taskID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDRuns = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/runs',
    tags: ['Tasks'],
    summary: 'List runs for a task',
    successDescription: 'A list of task runs',
  })
  .input(
    z.object({
      taskID: z.string(),
      after: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      afterTime: z.iso.datetime({ offset: true }).exactOptional(),
      beforeTime: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(RunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDRuns = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/runs',
    tags: ['Tasks'],
    summary: 'Manually start a task run, overriding the current schedule',
    successStatus: 201,
    successDescription: 'Run scheduled to start',
  })
  .input(
    z.object({
      taskID: z.string(),
      scheduledFor: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
        })
        .exactOptional(),
    }),
  )
  .output(RunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDRunsRunID = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/runs/{runID}',
    tags: ['Tasks'],
    summary: 'Retrieve a single run for a task',
    successDescription: 'The run record',
  })
  .input(z.object({ taskID: z.string(), runID: z.string() }))
  .output(RunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskIDRunsRunID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}/runs/{runID}',
    tags: ['Tasks'],
    summary: 'Cancel a running task',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(z.object({ taskID: z.string(), runID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDRunsRunIDLogs = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/runs/{runID}/logs',
    tags: ['Tasks'],
    summary: 'Retrieve all logs for a run',
    successDescription: 'All logs for a run',
  })
  .input(z.object({ taskID: z.string(), runID: z.string() }))
  .output(LogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDRunsRunIDRetry = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/runs/{runID}/retry',
    tags: ['Tasks'],
    summary: 'Retry a task run',
    successDescription: 'Run that has been queued',
  })
  .input(z.object({ taskID: z.string(), runID: z.string() }))
  .output(RunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
