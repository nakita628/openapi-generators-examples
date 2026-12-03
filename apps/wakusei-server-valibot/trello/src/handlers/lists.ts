import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.string(),
      fields: v.optional(v.optional(v.string(), 'name,closed,idBoard,pos')),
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
    v.object({
      id: v.string(),
      name: v.optional(v.string()),
      closed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      idBoard: v.optional(TrelloIDSchema),
      pos: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.picklist(['top', 'bottom']),
        ]),
      ),
      subscribed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      name: v.string(),
      idBoard: TrelloIDSchema,
      idListSource: v.optional(TrelloIDSchema),
      pos: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.picklist(['top', 'bottom']),
        ]),
      ),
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
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsIdMoveAllCards = os
  .route({
    method: 'POST',
    path: '/lists/{id}/moveAllCards',
    summary: 'Move all Cards in List',
    description: 'Move all Cards in a List',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdClosed = os
  .route({
    method: 'PUT',
    path: '/lists/{id}/closed',
    summary: 'Archive or unarchive a list',
    description: 'Archive or unarchive a list',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdIdBoard = os
  .route({
    method: 'PUT',
    path: '/lists/{id}/idBoard',
    summary: 'Move List to Board',
    description: 'Move a List to a different Board',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      field: v.picklist(['name', 'pos', 'subscribed']),
      value: v.optional(
        v.union([
          v.pipe(v.string(), v.description('The new name for the List')),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The new position for the List'),
          ),
          v.pipe(v.picklist(['top', 'bottom']), v.description('The new position for the List')),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ]),
      ),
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
  .input(v.object({ id: v.string(), filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdBoard = os
  .route({
    method: 'GET',
    path: '/lists/{id}/board',
    summary: 'Get the Board a List is on',
    description: 'Get the board a list is on',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), fields: v.optional(v.optional(v.string(), 'all')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdCards = os
  .route({
    method: 'GET',
    path: '/lists/{id}/cards',
    summary: 'Get Cards in a List',
    description: 'List the cards in a list',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(CardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
