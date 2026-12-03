import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttachedItemSchema } from '../components'

const t = initTRPC.create()

export const attachedItemsRouter = t.router({
  getAttachedItemsAttachedItemId: t.procedure
    .input(
      v.object({
        parent_item_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        'attached-item-id': v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachedItemsAttachedItemId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachedItemsAttachedItemIdDelete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
