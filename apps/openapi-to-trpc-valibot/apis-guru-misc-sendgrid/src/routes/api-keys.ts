import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyNameIdSchema, ApiKeyNameIdScopesSchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(v.partial(v.object({ limit: v.pipe(v.number(), v.integer()) })))
    .output(v.partial(v.object({ result: v.array(ApiKeyNameIdSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name you will use to describe this API Key.'),
          ),
          scopes: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The individual permissions that you are giving to this API Key.'),
            ),
          ),
        }),
        v.metadata({
          examples: [{ name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] }],
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          api_key: v.string(),
          api_key_id: v.string(),
          name: v.string(),
          scopes: v.array(v.string()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyId: t.procedure
    .input(v.object({ api_key_id: v.string() }))
    .output(v.partial(v.object({ result: v.array(ApiKeyNameIdScopesSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeysApiKeyId: t.procedure
    .input(
      v.object({
        api_key_id: v.string(),
        name: v.string(),
        scopes: v.optional(v.array(v.string())),
      }),
    )
    .output(ApiKeyNameIdScopesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyId: t.procedure.input(v.object({ api_key_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiKeysApiKeyId: t.procedure
    .input(
      v.object({
        api_key_id: v.string(),
        name: v.pipe(v.string(), v.description('The new name of the API Key.')),
      }),
    )
    .output(ApiKeyNameIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
