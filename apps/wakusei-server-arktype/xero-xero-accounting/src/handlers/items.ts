import { os } from '@orpc/server'
import { type } from 'arktype'
import { HistoryRecordSchema, HistoryRecordsSchema, ItemSchema, ItemsSchema } from '../components'

export const getItems = os
  .route({
    method: 'GET',
    path: '/Items',
    tags: ['Accounting'],
    summary: 'Retrieves items',
    successDescription: 'Success - return response of type Items array with all Item',
  })
  .input(
    type({
      'where?': type('string'),
      'order?': type('string'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItems = os
  .route({
    method: 'POST',
    path: '/Items',
    tags: ['Accounting'],
    summary: 'Updates or creates one or more items',
    successDescription: 'Success - return response of type Items array with newly created Item',
  })
  .input(
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Items?': type(ItemSchema).array(),
    }),
  )
  .output(ItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItems = os
  .route({
    method: 'PUT',
    path: '/Items',
    tags: ['Accounting'],
    summary: 'Creates one or more items',
    successDescription: 'Success - return response of type Items array with newly created Item',
  })
  .input(
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Items?': type(ItemSchema).array(),
    }),
  )
  .output(ItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemID = os
  .route({
    method: 'GET',
    path: '/Items/{ItemID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific item using a unique item Id',
    successDescription: 'Success - return response of type Items array with specified Item',
  })
  .input(
    type({
      ItemID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemID = os
  .route({
    method: 'POST',
    path: '/Items/{ItemID}',
    tags: ['Accounting'],
    summary: 'Updates a specific item',
    successDescription: 'Success - return response of type Items array with updated Item',
  })
  .input(
    type({
      ItemID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Items?': type(ItemSchema).array(),
    }),
  )
  .output(ItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsItemID = os
  .route({
    method: 'DELETE',
    path: '/Items/{ItemID}',
    tags: ['Accounting'],
    summary: 'Deletes a specific item',
    successStatus: 204,
    successDescription: 'Success - return response 204 no content',
  })
  .input(type({ ItemID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIDHistory = os
  .route({
    method: 'GET',
    path: '/Items/{ItemID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history for a specific item',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(type({ ItemID: type('string.uuid') }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItemsItemIDHistory = os
  .route({
    method: 'PUT',
    path: '/Items/{ItemID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific item',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    type({ ItemID: type('string.uuid'), 'HistoryRecords?': type(HistoryRecordSchema).array() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
