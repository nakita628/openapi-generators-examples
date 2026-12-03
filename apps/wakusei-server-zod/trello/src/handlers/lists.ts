import { os } from '@orpc/server'
import * as z from 'zod'
import { CardSchema, TrelloIDSchema } from '../components'

export const getListsId = os
  .route({
    method: 'GET',
    path: '/lists/{id}',
    summary: 'Get a List',
    description: 'Get information about a List',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      fields: z.string().default('name,closed,idBoard,pos').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsId = os
  .route({
    method: 'PUT',
    path: '/lists/{id}',
    summary: 'Update a List',
    description: 'Update the properties of a List',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      name: z.string().exactOptional(),
      closed: z.stringbool().exactOptional(),
      idBoard: TrelloIDSchema.exactOptional(),
      pos: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          ),
          z.enum(['top', 'bottom']),
        ])
        .exactOptional(),
      subscribed: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLists = os
  .route({
    method: 'POST',
    path: '/lists',
    summary: 'Create a new List',
    description: 'Create a new List on a Board',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string(),
      idBoard: TrelloIDSchema,
      idListSource: TrelloIDSchema.exactOptional(),
      pos: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          ),
          z.enum(['top', 'bottom']),
        ])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsIdArchiveAllCards = os
  .route({
    method: 'POST',
    path: '/lists/{id}/archiveAllCards',
    summary: 'Archive all Cards in List',
    description: 'Archive all cards in a list',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsIdMoveAllCards = os
  .route({
    method: 'POST',
    path: '/lists/{id}/moveAllCards',
    summary: 'Move all Cards in List',
    description: 'Move all Cards in a List',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdClosed = os
  .route({
    method: 'PUT',
    path: '/lists/{id}/closed',
    summary: 'Archive or unarchive a list',
    description: 'Archive or unarchive a list',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdIdBoard = os
  .route({
    method: 'PUT',
    path: '/lists/{id}/idBoard',
    summary: 'Move List to Board',
    description: 'Move a List to a different Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdField = os
  .route({
    method: 'PUT',
    path: '/lists/{id}/{field}',
    summary: 'Update a field on a List',
    description: 'Rename a list',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      field: z.enum(['name', 'pos', 'subscribed']),
      value: z
        .union([
          z.string().meta({ description: 'The new name for the List' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'The new position for the List' }),
          z.enum(['top', 'bottom']).meta({ description: 'The new position for the List' }),
          z.stringbool(),
        ])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdActions = os
  .route({
    method: 'GET',
    path: '/lists/{id}/actions',
    summary: 'Get Actions for a List',
    description: 'Get the Actions on a List',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdBoard = os
  .route({
    method: 'GET',
    path: '/lists/{id}/board',
    summary: 'Get the Board a List is on',
    description: 'Get the board a list is on',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), fields: z.string().default('all').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdCards = os
  .route({
    method: 'GET',
    path: '/lists/{id}/cards',
    summary: 'Get Cards in a List',
    description: 'List the cards in a list',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(CardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
