import { os } from '@orpc/server'
import * as z from 'zod'

export const getNotes = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of notes per page. Maximum: 30.', examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(z.any())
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
  .output(z.any())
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
    z.object({
      noteId: z.string().meta({ description: "Note's ID.", examples: ['654321cba'] }),
      reason: z
        .string()
        .meta({ examples: ['data-validation'] })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
