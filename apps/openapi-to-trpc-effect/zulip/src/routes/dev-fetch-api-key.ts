import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const devFetchApiKeyRouter = t.router({
  postDevFetchApiKey: t.procedure
    .output(Schema.toStandardSchemaV1(ApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
