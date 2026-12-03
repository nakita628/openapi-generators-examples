import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ItemDraftResponseSchema, ItemDraftSchema } from '../components'

const t = initTRPC.create()

export const itemDraftRouter = t.router({
  postItemDraft: t.procedure
    .input(Schema.toStandardSchemaV1(ItemDraftSchema))
    .output(Schema.toStandardSchemaV1(ItemDraftResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
