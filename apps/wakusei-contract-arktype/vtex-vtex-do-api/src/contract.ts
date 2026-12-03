import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'target.id': type('string').describe('ID of the order.'),
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of notes per page. Maximum: 30.'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of the page to be retrieved.'),
        'reason?': type('string'),
      }),
    )
    .output(type('unknown')),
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
      type({
        description: type('string').describe(
          'Note description. Maximum number of characters: 2000.',
        ),
        domain: type('string').describe('Note domain.'),
        target: type({
          'id?': type('string').describe('Target ID.'),
          'type?': type('string').describe('Target type.'),
          'url?': type('string').describe('Target URL.'),
        }).describe('Target.'),
      }),
    )
    .output(type('unknown')),
  getNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/notes/{noteId}',
      tags: ['Note'],
      summary: 'Retrieve Note',
      description: 'Retrieves a given note in VTEX DO, filtering by `noteId`.',
    })
    .input(type({ noteId: type('string').describe("Note's ID."), 'reason?': type('string') }))
    .output(type('unknown')),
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
      type({
        'assignee.email?': type('string'),
        'target.id?': type('string'),
        'context?': type('string'),
        'page?': type('string'),
        'perPage?': type('string'),
        'status?': type('string'),
      }),
    )
    .output(type('unknown')),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['Task'],
      summary: 'Create Task',
      description: 'Creates a new task in VTEX DO.',
    })
    .input(NewTaskRequestSchema)
    .output(type('unknown')),
  getTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}',
      tags: ['Task'],
      summary: 'Retrieve Task',
      description: 'Retrieves a given task, filtering by `taskId`.',
    })
    .input(type({ taskId: type('string') }))
    .output(type('unknown')),
  putTasksTaskId: oc
    .route({
      method: 'PUT',
      path: '/tasks/{taskId}',
      tags: ['Task'],
      summary: 'Update Task',
      description: "Updates a given task's status, for example, filtering by `taskId`.",
    })
    .input(type({ taskId: type('string'), status: type('string') }))
    .output(type('unknown')),
  postTasksTaskIdComments: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskId}/comments',
      tags: ['Task'],
      summary: 'Add Comment on a Task',
      description: 'Adds a comment to a given task, filtering by `taskId`.',
    })
    .input(type({ taskId: type('string'), text: type('string') }))
    .output(type('unknown')),
}
