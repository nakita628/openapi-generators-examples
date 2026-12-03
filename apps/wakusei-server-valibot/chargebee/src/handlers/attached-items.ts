import { os } from '@orpc/server'
import * as v from 'valibot'
import { AttachedItemSchema } from '../components'

export const getAttachedItemsAttachedItemId = os
  .route({
    method: 'GET',
    path: '/attached_items/{attached-item-id}',
    tags: ['attached_items'],
    summary: 'Retrieve an attached item',
    description: 'Retrieves details of an attached addon or a charge item.\n',
  })
  .input(
    v.object({
      'attached-item-id': v.string(),
      parent_item_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.metadata({ examples: [null], deprecated: false }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        attached_item: v.pipe(
          AttachedItemSchema,
          v.description('Resource object representing attached_item\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttachedItemsAttachedItemId = os
  .route({
    method: 'POST',
    path: '/attached_items/{attached-item-id}',
    tags: ['attached_items'],
    summary: 'Update an attached item',
    description: 'Updates an attached addon or a charge item for a plan.\n',
  })
  .input(v.object({ 'attached-item-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        attached_item: v.pipe(
          AttachedItemSchema,
          v.description('Resource object representing attached_item\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttachedItemsAttachedItemIdDelete = os
  .route({
    method: 'POST',
    path: '/attached_items/{attached-item-id}/delete',
    tags: ['attached_items'],
    summary: 'Delete an attached item',
    description: 'Deletes an attached addon or a charge item.\n',
  })
  .input(v.object({ 'attached-item-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        attached_item: v.pipe(
          AttachedItemSchema,
          v.description('Resource object representing attached_item\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
