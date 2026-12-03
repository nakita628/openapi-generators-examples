import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TasksTypesGroupBySchema,
  TasksTypesTaskInfoSchema,
  TasksTypesTaskListResponseBaseSchema,
  TypesDurationSchema,
  TypesErrorCauseSchema,
  TypesIdSchema,
  TypesNodeIdsSchema,
  TypesTaskIdSchema,
} from '../components'

export const postTasksCancel = os
  .route({
    method: 'POST',
    path: '/_tasks/_cancel',
    tags: ['tasks'],
    summary: 'Cancel a task',
    description:
      'WARNING: The task management API is new and should still be considered a beta feature.\nThe API may change in ways that are not backwards compatible.\n\nA task may continue to run for some time after it has been cancelled because it may not be able to safely stop its current activity straight away.\nIt is also possible that Elasticsearch must complete its work on other tasks before it can process the cancellation.\nThe get task information API will continue to list these cancelled tasks until they complete.\nThe cancelled flag in the response indicates that the cancellation command has been processed and the task will stop as soon as possible.\n\nTo troubleshoot why a cancelled task does not complete promptly, use the get task information API with the `?detailed` parameter to identify the other tasks the system is running.\nYou can also use the node hot threads API to obtain detailed information about the work the system is doing instead of completing the cancelled task.\n\nFor relocatable tasks, this API transparently follows the task across graceful shutdown relocations,\nso callers can keep using the original task ID. The returned task reports its `original_task_id` and `original_start_time_in_millis`\nif it is continuing work from an earlier task.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      actions: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      nodes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      parent_task_id: v.optional(v.string()),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(TasksTypesTaskListResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIdCancel = os
  .route({
    method: 'POST',
    path: '/_tasks/{task_id}/_cancel',
    tags: ['tasks'],
    summary: 'Cancel a task',
    description:
      'WARNING: The task management API is new and should still be considered a beta feature.\nThe API may change in ways that are not backwards compatible.\n\nA task may continue to run for some time after it has been cancelled because it may not be able to safely stop its current activity straight away.\nIt is also possible that Elasticsearch must complete its work on other tasks before it can process the cancellation.\nThe get task information API will continue to list these cancelled tasks until they complete.\nThe cancelled flag in the response indicates that the cancellation command has been processed and the task will stop as soon as possible.\n\nTo troubleshoot why a cancelled task does not complete promptly, use the get task information API with the `?detailed` parameter to identify the other tasks the system is running.\nYou can also use the node hot threads API to obtain detailed information about the work the system is doing instead of completing the cancelled task.\n\nFor relocatable tasks, this API transparently follows the task across graceful shutdown relocations,\nso callers can keep using the original task ID. The returned task reports its `original_task_id` and `original_start_time_in_millis`\nif it is continuing work from an earlier task.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      task_id: TypesTaskIdSchema,
      actions: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      nodes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      parent_task_id: v.optional(v.string()),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(TasksTypesTaskListResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskId = os
  .route({
    method: 'GET',
    path: '/_tasks/{task_id}',
    tags: ['tasks'],
    summary: 'Get task information',
    description:
      'Get information about a task currently running in the cluster.\n\nWARNING: The task management API is new and should still be considered a beta feature.\nThe API may change in ways that are not backwards compatible.\n\nIf the task identifier is not found, a 404 response code indicates that there are no resources that match the request.\n\nFor relocatable tasks, this API transparently follows the task across graceful shutdown relocations,\nso callers can keep using the original task ID. The returned task reports its `original_task_id` and `original_start_time_in_millis`\nif it is continuing work from an earlier task.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    v.object({
      task_id: TypesIdSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.object({
      completed: v.boolean(),
      task: TasksTypesTaskInfoSchema,
      response: v.optional(v.object({})),
      error: v.optional(TypesErrorCauseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasks = os
  .route({
    method: 'GET',
    path: '/_tasks',
    tags: ['tasks'],
    summary: 'Get all tasks',
    description:
      'Get information about the tasks currently running on one or more nodes in the cluster.\n\nWARNING: The task management API is new and should still be considered a beta feature.\nThe API may change in ways that are not backwards compatible.\n\nFor relocatable tasks, this API transparently follows the task across graceful shutdown relocations,\nso callers can keep using the original task ID. The returned task reports its `original_task_id` and `original_start_time_in_millis`\nif it is continuing work from an earlier task.\n\n**Identifying running tasks**\n\nThe `X-Opaque-Id header`, when provided on the HTTP request header, is going to be returned as a header in the response as well as in the headers field for in the task information.\nThis enables you to track certain calls or associate certain tasks with the client that started them.\nFor example:\n\n```\ncurl -i -H "X-Opaque-Id: 123456" "http://localhost:9200/_tasks?group_by=parents"\n```\n\nThe API returns the following result:\n\n```\nHTTP/1.1 200 OK\nX-Opaque-Id: 123456\ncontent-type: application/json; charset=UTF-8\ncontent-length: 831\n\n{\n  "tasks" : {\n    "u5lcZHqcQhu-rUoFaqDphA:45" : {\n      "node" : "u5lcZHqcQhu-rUoFaqDphA",\n      "id" : 45,\n      "type" : "transport",\n      "action" : "cluster:monitor/tasks/lists",\n      "start_time_in_millis" : 1513823752749,\n      "running_time_in_nanos" : 293139,\n      "cancellable" : false,\n      "headers" : {\n        "X-Opaque-Id" : "123456"\n      },\n      "children" : [\n        {\n          "node" : "u5lcZHqcQhu-rUoFaqDphA",\n          "id" : 46,\n          "type" : "direct",\n          "action" : "cluster:monitor/tasks/lists[n]",\n          "start_time_in_millis" : 1513823752750,\n          "running_time_in_nanos" : 92133,\n          "cancellable" : false,\n          "parent_task_id" : "u5lcZHqcQhu-rUoFaqDphA:45",\n          "headers" : {\n            "X-Opaque-Id" : "123456"\n          }\n        }\n      ]\n    }\n  }\n }\n```\nIn this example, `X-Opaque-Id: 123456` is the ID as a part of the response header.\nThe `X-Opaque-Id` in the task `headers` is the ID for the task that was initiated by the REST request.\nThe `X-Opaque-Id` in the children `headers` is the child task of the task that was initiated by the REST request.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    v.object({
      actions: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      detailed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      group_by: v.optional(v.optional(TasksTypesGroupBySchema, 'nodes')),
      nodes: v.optional(TypesNodeIdsSchema),
      parent_task_id: v.optional(TypesIdSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(TasksTypesTaskListResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
