import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        'target.id': v.pipe(
          v.string(),
          v.description('ID of the order.'),
          v.metadata({ examples: ['1172452900788-01'] }),
        ),
        perPage: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of notes per page. Maximum: 30.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of the page to be retrieved.'),
            v.metadata({ examples: [3] }),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
      }),
    )
    .output(v.any()),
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
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Note description. Maximum number of characters: 2000.'),
          v.metadata({ examples: ['Order ID in the marketplace is 786-09.'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('Note domain.'),
          v.metadata({ examples: ['oms'] }),
        ),
        target: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Target ID.'),
                v.metadata({ examples: ['v964735bdev-01'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('Target type.'),
                v.metadata({ examples: ['order'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('Target URL.'),
                v.metadata({
                  examples: [
                    'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                  ],
                }),
              ),
            }),
          ),
          v.description('Target.'),
        ),
      }),
    )
    .output(v.any()),
  getNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/notes/{noteId}',
      tags: ['Note'],
      summary: 'Retrieve Note',
      description: 'Retrieves a given note in VTEX DO, filtering by `noteId`.',
    })
    .input(
      v.object({
        noteId: v.pipe(
          v.string(),
          v.description("Note's ID."),
          v.metadata({ examples: ['654321cba'] }),
        ),
        reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
      }),
    )
    .output(v.any()),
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
    .output(v.any()),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['Task'],
      summary: 'Create Task',
      description: 'Creates a new task in VTEX DO.',
    })
    .input(NewTaskRequestSchema)
    .output(v.any()),
  getTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}',
      tags: ['Task'],
      summary: 'Retrieve Task',
      description: 'Retrieves a given task, filtering by `taskId`.',
    })
    .input(v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }))
    .output(v.any()),
  putTasksTaskId: oc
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
    .output(v.any()),
  postTasksTaskIdComments: oc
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
    .output(v.any()),
}
