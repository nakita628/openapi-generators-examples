import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Items: z.array(ItemSchema).exactOptional(),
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
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Items: z.array(ItemSchema).exactOptional(),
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
    z.object({
      ItemID: z.uuid(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      ItemID: z.uuid(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Items: z.array(ItemSchema).exactOptional(),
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
  .input(z.object({ ItemID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIDHistory = os
  .route({
    method: 'GET',
    path: '/Items/{ItemID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history for a specific item',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(z.object({ ItemID: z.uuid() }))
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
    z.object({ ItemID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
