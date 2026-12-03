import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cacheRouter = t.router({
  deleteCacheSourceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
