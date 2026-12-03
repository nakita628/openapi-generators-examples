import { initTRPC, TRPCError } from '@trpc/server'
import { ItemDraftResponseSchema, ItemDraftSchema } from '../components'

const t = initTRPC.create()

export const itemDraftRouter = t.router({
  postItemDraft: t.procedure
    .input(ItemDraftSchema)
    .output(ItemDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
