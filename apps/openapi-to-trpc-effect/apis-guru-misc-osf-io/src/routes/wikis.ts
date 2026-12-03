import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const wikisRouter = t.router({
  getWikisWikiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ wiki_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikisWikiIdContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ wiki_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
