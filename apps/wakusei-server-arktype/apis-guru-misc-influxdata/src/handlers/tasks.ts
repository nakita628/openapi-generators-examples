import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'name?': type('string'),
      'after?': type('string'),
      'user?': type('string'),
      'org?': type('string'),
      'orgID?': type('string'),
      'status?': type("'active' | 'inactive'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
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
  .input(type({ taskID: type('string') }))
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
  .input(type({ taskID: type('string') }))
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
    type({
      taskID: type('string'),
      'cron?': type('string').describe("Override the 'cron' option in the flux script."),
      'description?': type('string').describe('An optional description of the task.'),
      'every?': type('string').describe("Override the 'every' option in the flux script."),
      'flux?': type('string').describe('The Flux script to run for this task.'),
      'name?': type('string').describe("Override the 'name' option in the flux script."),
      'offset?': type('string').describe("Override the 'offset' option in the flux script."),
      'status?': TaskStatusTypeSchema,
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
  .input(type({ taskID: type('string') }))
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
  .input(type({ taskID: type('string'), 'labelID?': type('string') }))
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
  .input(type({ taskID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDLogs = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/logs',
    tags: ['Tasks'],
    summary: 'Retrieve all logs for a task',
    successDescription: 'All logs for a task',
  })
  .input(type({ taskID: type('string') }))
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
  .input(type({ taskID: type('string') }))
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
  .input(type({ taskID: type('string'), id: type('string'), 'name?': type('string') }))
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
  .input(type({ userID: type('string'), taskID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDOwners = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/owners',
    tags: ['Tasks'],
    summary: 'List all owners of a task',
    successDescription: 'A list of users who have owner privileges for a task',
  })
  .input(type({ taskID: type('string') }))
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
  .input(type({ taskID: type('string'), id: type('string'), 'name?': type('string') }))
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
  .input(type({ userID: type('string'), taskID: type('string') }))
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
    type({
      taskID: type('string'),
      'after?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'afterTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'beforeTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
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
    type({
      taskID: type('string'),
      'scheduledFor?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
        ),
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
  .input(type({ taskID: type('string'), runID: type('string') }))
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
  .input(type({ taskID: type('string'), runID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDRunsRunIDLogs = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/runs/{runID}/logs',
    tags: ['Tasks'],
    summary: 'Retrieve all logs for a run',
    successDescription: 'All logs for a run',
  })
  .input(type({ taskID: type('string'), runID: type('string') }))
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
  .input(type({ taskID: type('string'), runID: type('string') }))
  .output(RunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
