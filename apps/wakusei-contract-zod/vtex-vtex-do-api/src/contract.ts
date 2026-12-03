import { oc } from '@orpc/contract'
import * as z from 'zod'
import { NewTaskRequestSchema } from './components'

export const contract = {
  getNotes: oc
    .route({
      method: 'GET',
      path: '/notes',
      tags: ['Note'],
      summary: 'Get Notes by orderId',
      description: 'Retrieves notes related to a specific `orderId`.',
    })
    .input(
      z.object({
        'target.id': z
          .string()
          .meta({ description: 'ID of the order.', examples: ['1172452900788-01'] }),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of notes per page. Maximum: 30.', examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of the page to be retrieved.', examples: [3] })
          .exactOptional(),
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postNotes: oc
    .route({
      method: 'POST',
      path: '/notes',
      tags: ['Note'],
      summary: 'Create Note',
      description:
        "This endpoint creates a new note in VTEX DO. Be aware of the following limitations:\r\n\n\r- The maximum number of notes for an order is 30.\r\n\n\r- The maximum number of characters in a note's description is 2000.",
    })
    .input(
      z.object({
        description: z
          .string()
          .meta({
            description: 'Note description. Maximum number of characters: 2000.',
            examples: ['Order ID in the marketplace is 786-09.'],
          }),
        domain: z.string().meta({ description: 'Note domain.', examples: ['oms'] }),
        target: z
          .object({
            id: z
              .string()
              .meta({ description: 'Target ID.', examples: ['v964735bdev-01'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Target type.', examples: ['order'] })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'Target URL.',
                examples: [
                  'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                ],
              })
              .exactOptional(),
          })
          .meta({ description: 'Target.' }),
      }),
    )
    .output(z.any()),
  getNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/notes/{noteId}',
      tags: ['Note'],
      summary: 'Retrieve Note',
      description: 'Retrieves a given note in VTEX DO, filtering by `noteId`.',
    })
    .input(
      z.object({
        noteId: z.string().meta({ description: "Note's ID.", examples: ['654321cba'] }),
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Task'],
      summary: 'List tasks',
      description:
        'This endpoint allows you to filter tasks. You can choose between the following filtering options: \r\n\r\n- **Assignees:** using `assignee.email` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?assignee.email={{person@email.com}}&status={{open}}`. \r\n\r\n- **Targets:** using `targetId` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?target.id={{name}}&status={{open}}`. \r\n\r\n- **Paged tasks:** using `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?page={{1}}&perPage={{10}}&status=;{{-Closed}}`. \r\n\r\n- **Context:** using `context`, `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?context={{context}}&page={{1}}&perPage={{10}}&status={{-Closed}}`.',
    })
    .input(
      z.object({
        'assignee.email': z
          .string()
          .meta({ examples: ['{{assigneeEmail}}'] })
          .exactOptional(),
        'target.id': z
          .string()
          .meta({ examples: ['{{targetId}}'] })
          .exactOptional(),
        context: z
          .string()
          .meta({ examples: ['{{context}}'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['{{page}}'] })
          .exactOptional(),
        perPage: z
          .string()
          .meta({ examples: ['{{desired number per page}}'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['open'] })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['Task'],
      summary: 'Create Task',
      description: 'Creates a new task in VTEX DO.',
    })
    .input(NewTaskRequestSchema)
    .output(z.any()),
  getTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}',
      tags: ['Task'],
      summary: 'Retrieve Task',
      description: 'Retrieves a given task, filtering by `taskId`.',
    })
    .input(z.object({ taskId: z.string().meta({ examples: ['123456abc'] }) }))
    .output(z.any()),
  putTasksTaskId: oc
    .route({
      method: 'PUT',
      path: '/tasks/{taskId}',
      tags: ['Task'],
      summary: 'Update Task',
      description: "Updates a given task's status, for example, filtering by `taskId`.",
    })
    .input(z.object({ taskId: z.string().meta({ examples: ['123456abc'] }), status: z.string() }))
    .output(z.any()),
  postTasksTaskIdComments: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskId}/comments',
      tags: ['Task'],
      summary: 'Add Comment on a Task',
      description: 'Adds a comment to a given task, filtering by `taskId`.',
    })
    .input(z.object({ taskId: z.string().meta({ examples: ['123456abc'] }), text: z.string() }))
    .output(z.any()),
}
