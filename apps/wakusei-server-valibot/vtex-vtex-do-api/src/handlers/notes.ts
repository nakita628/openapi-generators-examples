import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNotes = os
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
  .output(v.any())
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
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Note description. Maximum number of characters: 2000.'),
        v.metadata({ examples: ['Order ID in the marketplace is 786-09.'] }),
      ),
      domain: v.pipe(v.string(), v.description('Note domain.'), v.metadata({ examples: ['oms'] })),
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
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotesNoteId = os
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
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
