import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'attached-item-id': z.string(),
      parent_item_id: z
        .string()
        .max(100)
        .meta({ examples: [null], deprecated: false }),
    }),
  )
  .output(
    z
      .object({
        attached_item: AttachedItemSchema.meta({
          description: 'Resource object representing attached_item\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'attached-item-id': z.string() }))
  .output(
    z
      .object({
        attached_item: AttachedItemSchema.meta({
          description: 'Resource object representing attached_item\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'attached-item-id': z.string() }))
  .output(
    z
      .object({
        attached_item: AttachedItemSchema.meta({
          description: 'Resource object representing attached_item\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
