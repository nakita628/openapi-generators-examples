import { os } from '@orpc/server'
import * as z from 'zod'
import { TaskAssignmentsSchema, TaskSchema } from '../components'

export const postTasks = os
  .route({
    method: 'POST',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Create task',
    description:
      'Creates a single task on a file. This task is not assigned to any user and\nwill need to be assigned separately.',
    successStatus: 201,
    successDescription: 'Returns the newly created task.',
  })
  .input(
    z.object({
      item: z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the file.', examples: ['11446498'] })
            .exactOptional(),
          type: z
            .literal('file')
            .meta({ description: 'The value will always be `file`.', examples: ['file'] })
            .exactOptional(),
        })
        .meta({ description: 'The file to attach the task to.' }),
      action: z
        .enum(['review', 'complete'])
        .default('review')
        .meta({
          description:
            'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
          examples: ['review'],
        })
        .exactOptional(),
      message: z
        .string()
        .default('')
        .meta({
          description: 'An optional message to include with the task.',
          examples: ['Please review'],
        })
        .exactOptional(),
      due_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      completion_rule: z
        .enum(['all_assignees', 'any_assignee'])
        .default('all_assignees')
        .meta({
          description:
            'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
          examples: ['all_assignees'],
        })
        .exactOptional(),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskId = os
  .route({
    method: 'GET',
    path: '/tasks/{task_id}',
    tags: ['Tasks'],
    summary: 'Get task',
    description: 'Retrieves information about a specific task.',
    successDescription: 'Returns a task object.',
  })
  .input(z.object({ task_id: z.string() }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskId = os
  .route({
    method: 'PUT',
    path: '/tasks/{task_id}',
    tags: ['Tasks'],
    summary: 'Update task',
    description:
      "Updates a task. This can be used to update a task's configuration, or to\nupdate its completion state.",
    successDescription: 'Returns the updated task object.',
  })
  .input(
    z.object({
      task_id: z.string(),
      action: z
        .enum(['review', 'complete'])
        .meta({
          description:
            'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
          examples: ['review'],
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ description: 'The message included with the task.', examples: ['Please review'] })
        .exactOptional(),
      due_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'When the task is due at.', examples: ['2012-12-12T10:53:43-08:00'] })
        .exactOptional(),
      completion_rule: z
        .enum(['all_assignees', 'any_assignee'])
        .meta({
          description:
            'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
          examples: ['all_assignees'],
        })
        .exactOptional(),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskId = os
  .route({
    method: 'DELETE',
    path: '/tasks/{task_id}',
    tags: ['Tasks'],
    summary: 'Remove task',
    description: 'Removes a task from a file.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the task was successfully deleted.',
  })
  .input(z.object({ task_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIdAssignments = os
  .route({
    method: 'GET',
    path: '/tasks/{task_id}/assignments',
    tags: ['Task assignments'],
    summary: 'List task assignments',
    description: 'Lists all of the assignments for a given task.',
    successDescription:
      'Returns a collection of task assignment defining what task on\na file has been assigned to which users and by who.',
  })
  .input(z.object({ task_id: z.string() }))
  .output(TaskAssignmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
