import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CacheInvalidationRequestSchemaSchema } from '../components'

const t = initTRPC.create()

export const cachekeyRouter = t.router({
  postCachekeyInvalidate: t.procedure
    .input(Schema.toStandardSchemaV1(CacheInvalidationRequestSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
