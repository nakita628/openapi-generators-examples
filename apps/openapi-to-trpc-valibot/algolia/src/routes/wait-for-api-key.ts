import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyOperationSchema, ApiKeySchema, GetApiKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const waitForApiKeyRouter = t.router({
  getWaitForApiKey: t.procedure
    .input(
      v.object({
        key: v.string(),
        operation: ApiKeyOperationSchema,
        apiKey: v.optional(ApiKeySchema),
      }),
    )
    .output(GetApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
