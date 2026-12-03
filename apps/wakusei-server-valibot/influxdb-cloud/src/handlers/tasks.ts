import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getTasksTaskIDRuns = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/runs',
    tags: ['Tasks'],
    summary: 'List runs for a task',
    description:
      'Retrieves a list of runs for a [task](https://docs.influxdata.com/influxdb/cloud/process-data/).\n\nTo limit which task runs are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all task runs up to the default `limit`.\n',
    successDescription: 'Success. The response body contains the list of task runs.',
  })
  .input(
    v.object({
      taskID: v.string(),
      after: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      afterTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      beforeTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(RunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDRuns = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/runs',
    tags: ['Data I/O endpoints', 'Tasks'],
    summary: 'Start a task run, overriding the schedule',
    description:
      'Schedules a task run to start immediately, ignoring scheduled runs.\n\nUse this endpoint to manually start a task run.\nScheduled runs will continue to run as scheduled.\nThis may result in concurrently running tasks.\n\nTo _retry_ a previous run (and avoid creating a new run),\nuse the [`POST /api/v2/tasks/{taskID}/runs/{runID}/retry` endpoint](#operation/PostTasksIDRunsIDRetry).\n',
    successStatus: 201,
    successDescription: 'Success. The run is scheduled to start.',
  })
  .input(
    v.object({
      taskID: v.string(),
      scheduledFor: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
          ),
        ),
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
    summary: 'Retrieve a run for a task.',
    description:
      'Retrieves a specific run for a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nUse this endpoint to retrieve detail and logs for a specific task run.\n',
    successDescription: 'Success. The response body contains the task run.',
  })
  .input(v.object({ taskID: v.string(), runID: v.string() }))
  .output(RunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskIDRunsRunID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}/runs/{runID}',
    tags: ['Tasks'],
    summary: 'Cancel a running task',
    description:
      "Cancels a running [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nUse this endpoint with InfluxDB OSS to cancel a running task.\n\n#### InfluxDB Cloud\n\n- Doesn't support this operation.\n",
    successStatus: 204,
    successDescription:
      "Success. The `DELETE` is accepted and the run will be cancelled.\n\n#### InfluxDB Cloud\n\n- Doesn't support this operation.\n- Doesn't return this status.\n",
  })
  .input(v.object({ taskID: v.string(), runID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDRunsRunIDRetry = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/runs/{runID}/retry',
    tags: ['Tasks'],
    summary: 'Retry a task run',
    description:
      'Queues a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task)  run to\nretry and returns the scheduled run.\n\nTo manually start a _new_ task run, use the\n[`POST /api/v2/tasks/{taskID}/runs` endpoint](#operation/PostTasksIDRuns).\n\n#### Limitations\n\n- The task must be _active_ (`status: "active"`).\n',
    successDescription: 'Success. The response body contains the queued run.',
  })
  .input(v.object({ taskID: v.string(), runID: v.string() }))
  .output(RunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDLogs = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/logs',
    tags: ['Tasks'],
    summary: 'Retrieve all logs for a task',
    description:
      'Retrieves a list of all logs for a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nWhen an InfluxDB task runs, a “run” record is created in the task’s history.\nLogs associated with each run provide relevant log messages, timestamps, and the exit status of the run attempt.\n\nUse this endpoint to retrieve only the log events for a task,\nwithout additional task metadata.\n',
    successDescription:
      'Success. The response body contains an `events` list with logs for the task.\nEach log event `message` contains detail about the event.\nIf a task run fails, InfluxDB logs an event with the reason for the failure.\n',
  })
  .input(v.object({ taskID: v.string() }))
  .output(LogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDRunsRunIDLogs = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/runs/{runID}/logs',
    tags: ['Tasks'],
    summary: 'Retrieve all logs for a run',
    description:
      'Retrieves all logs for a task run.\nA log is a list of run events with `runID`, `time`, and `message` properties.\n\nUse this endpoint to help analyze task performance and troubleshoot failed task runs.\n',
    successDescription:
      'Success. The response body contains an `events` list with logs for the task run.\nEach log event `message` contains detail about the event.\nIf a run fails, InfluxDB logs an event with the reason for the failure.\n',
  })
  .input(v.object({ taskID: v.string(), runID: v.string() }))
  .output(LogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDLabels = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/labels',
    tags: ['Tasks'],
    summary: 'List labels for a task',
    description:
      'Retrieves a list of all labels for a task.\n\nLabels may be used for grouping and filtering tasks.\n',
    successDescription: 'Success. The response body contains a list of all labels for the task.',
  })
  .input(v.object({ taskID: v.string() }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDLabels = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/labels',
    tags: ['Tasks'],
    summary: 'Add a label to a task',
    description:
      'Adds a label to a task.\n\nUse this endpoint to add a label that you can use to filter tasks in the InfluxDB UI.\n',
    successStatus: 201,
    successDescription: 'Success. The response body contains a list of all labels for the task.',
  })
  .input(
    v.object({
      taskID: v.string(),
      labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
    }),
  )
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}/labels/{labelID}',
    tags: ['Tasks'],
    summary: 'Delete a label from a task',
    description: 'Deletes a label from a task.\n',
    successStatus: 204,
    successDescription: 'Success. The label is deleted.',
  })
  .input(v.object({ taskID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDMembers = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/members',
    tags: ['Tasks'],
    summary: 'List all task members',
    description:
      "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nLists all users that have the `member` role for the specified [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n",
    deprecated: true,
    successDescription:
      'Success. The response body contains a list of `users` that have\nthe `member` role for a task.\n',
  })
  .input(v.object({ taskID: v.string() }))
  .output(ResourceMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDMembers = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/members',
    tags: ['Tasks'],
    summary: 'Add a member to a task',
    description:
      "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nAdds a user to members of a task and returns the member.\n",
    deprecated: true,
    successStatus: 201,
    successDescription: 'Created. The user is added to task members.',
  })
  .input(
    v.object({
      taskID: v.string(),
      id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
      ),
    }),
  )
  .output(ResourceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskIDMembersUserID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}/members/{userID}',
    tags: ['Tasks'],
    summary: 'Remove a member from a task',
    description:
      "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRemoves a member from a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n",
    deprecated: true,
    successStatus: 204,
    successDescription: 'Member removed',
  })
  .input(v.object({ userID: v.string(), taskID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIDOwners = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}/owners',
    tags: ['Tasks'],
    summary: 'List all owners of a task',
    description:
      "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRetrieves all users that have owner permission for a task.\n",
    deprecated: true,
    successDescription:
      'Success.\nThe response contains a list of `users` that have the `owner` role for the task.\n\nIf the task has no owners, the response contains an empty `users` array.\n',
  })
  .input(v.object({ taskID: v.string() }))
  .output(ResourceOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIDOwners = os
  .route({
    method: 'POST',
    path: '/tasks/{taskID}/owners',
    tags: ['Tasks'],
    summary: 'Add an owner for a task',
    description:
      "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nAssigns a task `owner` role to a user.\n\nUse this endpoint to create a _resource owner_ for the task.\nA _resource owner_ is a user with `role: owner` for a specific resource.\n",
    deprecated: true,
    successStatus: 201,
    successDescription:
      'Created. The task `owner` role is assigned to the user.\nThe response body contains the resource owner with\nrole and user detail.\n',
  })
  .input(
    v.object({
      taskID: v.string(),
      id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
      ),
    }),
  )
  .output(ResourceOwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskIDOwnersUserID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}/owners/{userID}',
    tags: ['Tasks'],
    summary: 'Remove an owner from a task',
    description:
      "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n",
    deprecated: true,
    successStatus: 204,
    successDescription: 'Owner removed',
  })
  .input(v.object({ userID: v.string(), taskID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Data I/O endpoints', 'Tasks'],
    summary: 'List all tasks',
    description:
      'Retrieves a list of [tasks](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nTo limit which tasks are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all tasks up to the default `limit`.\n',
    successDescription: 'Success.\nThe response body contains the list of tasks.\n',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      after: v.optional(v.string()),
      user: v.optional(v.string()),
      org: v.optional(v.string()),
      orgID: v.optional(v.string()),
      status: v.optional(v.picklist(['active', 'inactive'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sortBy: v.optional(v.literal('name')),
      type: v.optional(v.picklist(['basic', 'system'])),
      scriptID: v.optional(v.string()),
    }),
  )
  .output(TasksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasks = os
  .route({
    method: 'POST',
    path: '/tasks',
    tags: ['Data I/O endpoints', 'Tasks'],
    summary: 'Create a task',
    description:
      'Creates a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task) and returns the task.\n\nUse this endpoint to create a scheduled task that runs a Flux script.\n\n#### InfluxDB Cloud\n\n- You can use either `flux` or `scriptID` to provide the task script.\n\n  - `flux`: a string of "raw" Flux that contains task options and the script--for example:\n\n    ```json\n    {\n      "flux": "option task = {name: \\"CPU Total 1 Hour New\\", every: 1h}\\\n      from(bucket: \\"telegraf\\")\n        |> range(start: -1h)\n        |> filter(fn: (r) => (r._measurement == \\"cpu\\"))\n        |> filter(fn: (r) =>\\n\\t\\t(r._field == \\"usage_system\\"))\n        |> filter(fn: (r) => (r.cpu == \\"cpu-total\\"))\n        |> aggregateWindow(every: 1h, fn: max)\n        |> to(bucket: \\"cpu_usage_user_total_1h\\", org: \\"INFLUX_ORG\\")",\n      "status": "active",\n      "description": "This task downsamples CPU data every hour"\n    }\n    ```\n\n  - `scriptID`: the ID of an [invokable script](#tag/Invokable-Scripts)\n    for the task to run.\n    To pass task options when using `scriptID`, pass the options as\n    properties in the request body--for example:\n\n    ```json\n    {\n      "name": "CPU Total 1 Hour New",\n      "description": "This task downsamples CPU data every hour",\n      "every": "1h",\n      "scriptID": "SCRIPT_ID",\n      "scriptParameters":\n        {\n          "rangeStart": "-1h",\n          "bucket": "telegraf",\n          "filterField": "cpu-total"\n        }\n      }\n    ```\n\n#### Limitations:\n\n- You can\'t use `flux` and `scriptID` for the same task.\n\n#### Related guides\n\n- [Get started with tasks](https://docs.influxdata.com/influxdb/cloud/process-data/get-started/)\n- [Create a task](https://docs.influxdata.com/influxdb/cloud/process-data/manage-tasks/create-task/)\n- [Common tasks](https://docs.influxdata.com/influxdb/cloud/process-data/common-tasks/)\n- [Task configuration options](https://docs.influxdata.com/influxdb/cloud/process-data/task-options/)\n',
    successStatus: 201,
    successDescription: 'Success. The response body contains a `tasks` list with the new task.',
  })
  .input(TaskCreateRequestSchema)
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskID = os
  .route({
    method: 'GET',
    path: '/tasks/{taskID}',
    tags: ['Data I/O endpoints', 'Tasks'],
    summary: 'Retrieve a task',
    description:
      'Retrieves a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n',
    successDescription: 'Success. The response body contains the task.',
  })
  .input(v.object({ taskID: v.string() }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskID = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskID}',
    tags: ['Tasks'],
    summary: 'Delete a task',
    description:
      'Deletes a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task) and associated records.\n\nUse this endpoint to delete a task and all associated records (task runs, logs, and labels).\nOnce the task is deleted, InfluxDB cancels all scheduled runs of the task.\n\nIf you want to disable a task instead of delete it, [update the task status to `inactive`](#operation/PatchTasksID).\n',
    successStatus: 204,
    successDescription: 'Success. The task and task runs are deleted. Scheduled runs are canceled.',
  })
  .input(v.object({ taskID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksTaskID = os
  .route({
    method: 'PATCH',
    path: '/tasks/{taskID}',
    tags: ['Tasks'],
    summary: 'Update a task',
    description:
      'Updates a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task),\nand then cancels all scheduled runs of the task.\n\nUse this endpoint to set, modify, or clear task properties--for example: `cron`, `name`, `flux`, `status`.\nOnce InfluxDB applies the update, it cancels all previously scheduled runs of the task.\n\nTo update a task, pass an object that contains the updated key-value pairs.\nTo activate or inactivate a task, set the `status` property.\n_`"status": "inactive"`_ cancels scheduled runs and prevents manual runs of the task.\n\n#### InfluxDB Cloud\n\n- Use either `flux` or `scriptID` to provide the task script.\n\n  - `flux`: a string of "raw" Flux that contains task options and the script--for example:\n\n    ```json\n    {\n      "flux": "option task = {name: \\"CPU Total 1 Hour New\\", every: 1h}\\\n      from(bucket: \\"telegraf\\")\n        |> range(start: -1h)\n        |> filter(fn: (r) => (r._measurement == \\"cpu\\"))\n        |> filter(fn: (r) =>\\n\\t\\t(r._field == \\"usage_system\\"))\n        |> filter(fn: (r) => (r.cpu == \\"cpu-total\\"))\n        |> aggregateWindow(every: 1h, fn: max)\n        |> to(bucket: \\"cpu_usage_user_total_1h\\", org: \\"INFLUX_ORG\\")",\n      "status": "active",\n      "description": "This task downsamples CPU data every hour"\n    }\n    ```\n\n  - `scriptID`: the ID of an [invokable script](#tag/Invokable-Scripts)\n    for the task to run.\n    To pass task options when using `scriptID`, pass the options as\n    properties in the request body--for example:\n\n    ```json\n    {\n      "name": "CPU Total 1 Hour New",\n      "description": "This task downsamples CPU data every hour",\n      "every": "1h",\n      "scriptID": "SCRIPT_ID",\n      "scriptParameters":\n        {\n          "rangeStart": "-1h",\n          "bucket": "telegraf",\n          "filterField": "cpu-total"\n        }\n      }\n    ```\n\n#### Limitations:\n\n- You can\'t use `flux` and `scriptID` for the same task.\n',
    successDescription: 'Success. The response body contains the updated task.',
  })
  .input(
    v.object({
      taskID: v.string(),
      status: v.optional(TaskStatusTypeSchema),
      flux: v.optional(
        v.pipe(v.string(), v.description('Update the Flux script that the task runs.')),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description("Update the 'name' option in the flux script.")),
      ),
      every: v.optional(
        v.pipe(v.string(), v.description("Update the 'every' option in the flux script.")),
      ),
      cron: v.optional(
        v.pipe(v.string(), v.description("Update the 'cron' option in the flux script.")),
      ),
      offset: v.optional(
        v.pipe(v.string(), v.description("Update the 'offset' option in the flux script.")),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Update the description of the task.')),
      ),
      scriptID: v.optional(v.pipe(v.string(), v.description("Update the 'scriptID' of the task."))),
      scriptParameters: v.optional(
        v.pipe(v.object({}), v.description("Update the 'scriptParameters' of the task.")),
      ),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
