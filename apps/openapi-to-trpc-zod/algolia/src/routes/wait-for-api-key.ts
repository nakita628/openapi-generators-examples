import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeyOperationSchema, ApiKeySchema, GetApiKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const waitForApiKeyRouter = t.router({
  getWaitForApiKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        operation: ApiKeyOperationSchema,
        apiKey: ApiKeySchema.exactOptional(),
      }),
    )
    .output(GetApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
