import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CachePostRequestSchema } from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  postCache: t.procedure.input(Schema.toStandardSchemaV1(CachePostRequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCacheNonce: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nonce: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
