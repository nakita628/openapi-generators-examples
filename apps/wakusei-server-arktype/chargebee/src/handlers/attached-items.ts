import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'attached-item-id': type('string'),
      parent_item_id: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    }),
  )
  .output(
    type({
      attached_item: AttachedItemSchema.describe('Resource object representing attached_item\n'),
    }),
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
  .input(type({ 'attached-item-id': type('string') }))
  .output(
    type({
      attached_item: AttachedItemSchema.describe('Resource object representing attached_item\n'),
    }),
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
  .input(type({ 'attached-item-id': type('string') }))
  .output(
    type({
      attached_item: AttachedItemSchema.describe('Resource object representing attached_item\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
