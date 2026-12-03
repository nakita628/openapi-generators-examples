import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttachedItemSchema } from '../components'

const t = initTRPC.create()

export const attachedItemsRouter = t.router({
  getAttachedItemsAttachedItemId: t.procedure
    .input(
      z.object({
        parent_item_id: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false }),
        'attached-item-id': z.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachedItemsAttachedItemId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachedItemsAttachedItemIdDelete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
