import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountApiKeyCreateResponseSchema,
  AccountApiKeyGetResponseSchema,
  AccountApiKeyListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiKeyRouter = t.router({
  getApiKey: t.procedure
    .input(v.partial(v.object({ account_id: v.string() })))
    .output(AccountApiKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKey: t.procedure
    .input(
      v.object({
        account_id: v.optional(v.string()),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(25)),
          v.description(
            'Name for the API key. Must be unique on the account and at most 25 characters.',
          ),
        ),
      }),
    )
    .output(AccountApiKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyApiKeyId: t.procedure
    .input(
      v.object({
        api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)),
        account_id: v.optional(v.string()),
      }),
    )
    .output(AccountApiKeyGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeyApiKeyId: t.procedure
    .input(
      v.object({
        api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)),
        account_id: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
            v.description(
              'New name for the API key. Must be unique on the account and at most 25 characters.',
            ),
          ),
        ),
        is_primary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
            ),
          ),
        ),
      }),
    )
    .output(AccountApiKeyGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyApiKeyId: t.procedure
    .input(
      v.object({
        api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)),
        account_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
