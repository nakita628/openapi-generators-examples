import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      item: type({
        'id?': type('string').describe('The ID of the file.'),
        'type?': type("'file'").describe('The value will always be `file`.'),
      }).describe('The file to attach the task to.'),
      'action?': type("'review' | 'complete'").describe(
        'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
      ),
      'message?': type('string').describe('An optional message to include with the task.'),
      'due_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Defines when the task is due. Defaults to `null` if not\nprovided.'),
      'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
      ),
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
  .input(type({ task_id: type('string') }))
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
    type({
      task_id: type('string'),
      'action?': type("'review' | 'complete'").describe(
        'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
      ),
      'message?': type('string').describe('The message included with the task.'),
      'due_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the task is due at.'),
      'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
      ),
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
  .input(type({ task_id: type('string') }))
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
  .input(type({ task_id: type('string') }))
  .output(TaskAssignmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
