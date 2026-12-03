import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IamApiKeyCreatedSchema, IamApiKeySchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const apiKeyRouter = t.router({
  getApiKey: t.procedure
    .output(z.object({ 'api-keys': z.array(IamApiKeySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKey: t.procedure
    .input(
      z.object({
        'role-id': z.uuid().meta({ description: 'IAM API Key Role ID' }),
        name: z.string().min(1).max(255).meta({ description: 'IAM API Key Name' }),
      }),
    )
    .output(IamApiKeyCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IamApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
