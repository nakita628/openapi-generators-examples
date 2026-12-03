import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonErrorCauseSchema,
  CommonIdSchema,
  CommonStringOrStringArraySchema,
  CommonTaskIdSchema,
  TasksCommonGroupBySchema,
  TasksCommonTaskInfoSchema,
  TasksCommonTaskListResponseBaseSchema,
  TasksCommonTaskResponseSchema,
} from '../components'

export const getTasks = os
  .route({ method: 'GET', path: '/_tasks', description: 'Returns a list of tasks.' })
  .input(
    z.object({
      actions: CommonStringOrStringArraySchema.exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      group_by: TasksCommonGroupBySchema.default('nodes').exactOptional(),
      nodes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            "A comma-separated list of node IDs or names used to limit the returned information. Use `_local` to return information from the node you're connecting to, specify the node name to get information from a specific node, or keep the parameter empty to get information from all nodes.",
        })
        .exactOptional(),
      parent_task_id: CommonIdSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_completion: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(TasksCommonTaskListResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksCancel = os
  .route({
    method: 'POST',
    path: '/_tasks/_cancel',
    description: 'Cancels a task, if it can be cancelled through an API.',
  })
  .input(
    z.object({
      actions: CommonStringOrStringArraySchema.exactOptional(),
      nodes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      parent_task_id: z.string().exactOptional(),
      wait_for_completion: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(TasksCommonTaskListResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskId = os
  .route({
    method: 'GET',
    path: '/_tasks/{task_id}',
    description: 'Returns information about a task.',
  })
  .input(
    z.object({
      task_id: CommonIdSchema,
      timeout: CommonDurationSchema.default('30s').exactOptional(),
      wait_for_completion: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      completed: z.boolean(),
      task: TasksCommonTaskInfoSchema,
      response: TasksCommonTaskResponseSchema.exactOptional(),
      error: CommonErrorCauseSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIdCancel = os
  .route({
    method: 'POST',
    path: '/_tasks/{task_id}/_cancel',
    description: 'Cancels a task, if it can be cancelled through an API.',
  })
  .input(
    z.object({
      task_id: CommonTaskIdSchema,
      actions: CommonStringOrStringArraySchema.exactOptional(),
      nodes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      parent_task_id: z.string().exactOptional(),
      wait_for_completion: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(TasksCommonTaskListResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
