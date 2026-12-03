import { os } from '@orpc/server'
import * as v from 'valibot'
import { NewTaskRequestSchema } from '../components'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Task'],
    summary: 'List tasks',
    description:
      'This endpoint allows you to filter tasks. You can choose between the following filtering options: \r\n\r\n- **Assignees:** using `assignee.email` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?assignee.email={{person@email.com}}&status={{open}}`. \r\n\r\n- **Targets:** using `targetId` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?target.id={{name}}&status={{open}}`. \r\n\r\n- **Paged tasks:** using `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?page={{1}}&perPage={{10}}&status=;{{-Closed}}`. \r\n\r\n- **Context:** using `context`, `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?context={{context}}&page={{1}}&perPage={{10}}&status={{-Closed}}`.',
  })
  .input(
    v.object({
      'assignee.email': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['{{assigneeEmail}}'] })),
      ),
      'target.id': v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{targetId}}'] }))),
      context: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{context}}'] }))),
      page: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] }))),
      perPage: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['{{desired number per page}}'] })),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['open'] }))),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasks = os
  .route({
    method: 'POST',
    path: '/tasks',
    tags: ['Task'],
    summary: 'Create Task',
    description: 'Creates a new task in VTEX DO.',
  })
  .input(NewTaskRequestSchema)
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskId = os
  .route({
    method: 'GET',
    path: '/tasks/{taskId}',
    tags: ['Task'],
    summary: 'Retrieve Task',
    description: 'Retrieves a given task, filtering by `taskId`.',
  })
  .input(v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskId = os
  .route({
    method: 'PUT',
    path: '/tasks/{taskId}',
    tags: ['Task'],
    summary: 'Update Task',
    description: "Updates a given task's status, for example, filtering by `taskId`.",
  })
  .input(
    v.object({
      taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })),
      status: v.string(),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIdComments = os
  .route({
    method: 'POST',
    path: '/tasks/{taskId}/comments',
    tags: ['Task'],
    summary: 'Add Comment on a Task',
    description: 'Adds a comment to a given task, filtering by `taskId`.',
  })
  .input(
    v.object({
      taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })),
      text: v.string(),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
