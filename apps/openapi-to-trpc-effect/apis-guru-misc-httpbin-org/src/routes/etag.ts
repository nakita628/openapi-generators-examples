import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const etagRouter = t.router({
  getEtagEtag: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ etag: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
