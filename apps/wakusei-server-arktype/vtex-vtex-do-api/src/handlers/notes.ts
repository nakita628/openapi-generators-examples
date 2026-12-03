import { os } from '@orpc/server'
import { type } from 'arktype'

export const getNotes = os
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotes = os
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
      description: type('string').describe('Note description. Maximum number of characters: 2000.'),
      domain: type('string').describe('Note domain.'),
      target: type({
        'id?': type('string').describe('Target ID.'),
        'type?': type('string').describe('Target type.'),
        'url?': type('string').describe('Target URL.'),
      }).describe('Target.'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotesNoteId = os
  .route({
    method: 'GET',
    path: '/notes/{noteId}',
    tags: ['Note'],
    summary: 'Retrieve Note',
    description: 'Retrieves a given note in VTEX DO, filtering by `noteId`.',
  })
  .input(type({ noteId: type('string').describe("Note's ID."), 'reason?': type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
