import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2InstagramHashtagsCleaner: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ post: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
