import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const viewOnlyLinksRouter = t.router({
  getViewOnlyLinksLinkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getViewOnlyLinksLinkIdNodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
