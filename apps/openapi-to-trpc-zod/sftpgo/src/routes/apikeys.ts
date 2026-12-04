import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { APIKeySchema, APIKeyScopeSchema, ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const apikeysRouter = t.router({
  getApikeys: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(APIKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApikeys: t.procedure
    .input(APIKeySchema)
    .output(
      z.object({
        mesage: z
          .string()
          .meta({
            examples: [
              'API key created. This is the only time the API key is visible, please save it.',
            ],
          })
          .exactOptional(),
        key: z.string().meta({ description: 'generated API key' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApikeysId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(APIKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApikeysId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'User friendly key name' }).exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
          })
          .exactOptional(),
        scope: APIKeyScopeSchema.exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        last_use_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          })
          .exactOptional(),
        expires_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'expiration time as unix timestamp in milliseconds' })
          .exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
          })
          .exactOptional(),
        admin: z
          .string()
          .meta({
            description:
              'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
          })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApikeysId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
