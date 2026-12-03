import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeyNameIdSchema, ApiKeyNameIdScopesSchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(z.object({ limit: z.int().exactOptional() }))
    .output(z.object({ result: z.array(ApiKeyNameIdSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(
      z
        .object({
          name: z.string().meta({ description: 'The name you will use to describe this API Key.' }),
          scopes: z
            .array(z.string())
            .meta({
              description: 'The individual permissions that you are giving to this API Key.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] }],
        }),
    )
    .output(
      z.object({
        api_key: z.string().exactOptional(),
        api_key_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyId: t.procedure
    .input(z.object({ api_key_id: z.string() }))
    .output(z.object({ result: z.array(ApiKeyNameIdScopesSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeysApiKeyId: t.procedure
    .input(
      z.object({
        api_key_id: z.string(),
        name: z.string(),
        scopes: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ApiKeyNameIdScopesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyId: t.procedure.input(z.object({ api_key_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiKeysApiKeyId: t.procedure
    .input(
      z.object({
        api_key_id: z.string(),
        name: z.string().meta({ description: 'The new name of the API Key.' }),
      }),
    )
    .output(ApiKeyNameIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
