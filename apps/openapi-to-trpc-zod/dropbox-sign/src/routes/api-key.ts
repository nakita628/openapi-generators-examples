import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountApiKeyCreateResponseSchema,
  AccountApiKeyGetResponseSchema,
  AccountApiKeyListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiKeyRouter = t.router({
  getApiKey: t.procedure
    .input(z.object({ account_id: z.string().exactOptional() }))
    .output(AccountApiKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKey: t.procedure
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        name: z
          .string()
          .max(25)
          .meta({
            description:
              'Name for the API key. Must be unique on the account and at most 25 characters.',
          }),
      }),
    )
    .output(AccountApiKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyApiKeyId: t.procedure
    .input(
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
        account_id: z.string().exactOptional(),
      }),
    )
    .output(AccountApiKeyGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeyApiKeyId: t.procedure
    .input(
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
        account_id: z.string().exactOptional(),
        name: z
          .string()
          .max(25)
          .nullable()
          .meta({
            description:
              'New name for the API key. Must be unique on the account and at most 25 characters.',
          })
          .exactOptional(),
        is_primary: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
          })
          .exactOptional(),
      }),
    )
    .output(AccountApiKeyGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyApiKeyId: t.procedure
    .input(
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
        account_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
