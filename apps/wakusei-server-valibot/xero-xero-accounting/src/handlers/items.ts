import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      summarizeErrors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Items: v.optional(v.array(ItemSchema)),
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
    v.object({
      summarizeErrors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Items: v.optional(v.array(ItemSchema)),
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
    v.object({
      ItemID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      ItemID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Items: v.optional(v.array(ItemSchema)),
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
  .input(
    v.object({
      ItemID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIDHistory = os
  .route({
    method: 'GET',
    path: '/Items/{ItemID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history for a specific item',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      ItemID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      ItemID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      HistoryRecords: v.optional(v.array(HistoryRecordSchema)),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
