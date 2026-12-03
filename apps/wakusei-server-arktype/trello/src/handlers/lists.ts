import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardSchema, TrelloIDSchema } from '../components'

export const getListsId = os
  .route({
    method: 'GET',
    path: '/lists/{id}',
    summary: 'Get a List',
    description: 'Get information about a List',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), 'fields?': type('string') }))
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
    type({
      id: type('string'),
      'name?': type('string'),
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idBoard?': TrelloIDSchema,
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          type("'top' | 'bottom'"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      name: type('string'),
      idBoard: TrelloIDSchema,
      'idListSource?': TrelloIDSchema,
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          type("'top' | 'bottom'"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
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
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsIdMoveAllCards = os
  .route({
    method: 'POST',
    path: '/lists/{id}/moveAllCards',
    summary: 'Move all Cards in List',
    description: 'Move all Cards in a List',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdClosed = os
  .route({
    method: 'PUT',
    path: '/lists/{id}/closed',
    summary: 'Archive or unarchive a list',
    description: 'Archive or unarchive a list',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdIdBoard = os
  .route({
    method: 'PUT',
    path: '/lists/{id}/idBoard',
    summary: 'Move List to Board',
    description: 'Move a List to a different Board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      field: type("'name' | 'pos' | 'subscribed'"),
      'value?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').describe('The new name for the List'),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
            .describe('The new position for the List'),
          type("'top' | 'bottom'").describe('The new position for the List'),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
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
  .input(type({ id: type('string'), 'filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdBoard = os
  .route({
    method: 'GET',
    path: '/lists/{id}/board',
    summary: 'Get the Board a List is on',
    description: 'Get the board a list is on',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdCards = os
  .route({
    method: 'GET',
    path: '/lists/{id}/cards',
    summary: 'Get Cards in a List',
    description: 'List the cards in a list',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(type(CardSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
