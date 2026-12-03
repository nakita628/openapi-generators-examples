import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiKeyCreateRequestSchema,
  ApiKeyCreateResponseSchema,
  ApiKeyRevokeResponseSchema,
  ApiKeysListResponseItemSchema,
} from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .output(
      z.array(ApiKeysListResponseItemSchema).meta({
        examples: [
          [
            {
              id: 165432,
              name: 'mykey_1',
              created_at: '2022-11-15T20:13:35Z',
              created_by: {
                id: '629982cc-de05-43db-ae16-28f2399c4910',
                name: 'John Smith',
                image: 'http://link.to.image',
              },
              last_used_at: '2022-11-15T20:22:51Z',
              last_used_from_addr: '192.0.2.255',
            },
            {
              id: 165433,
              name: 'mykey_2',
              created_at: '2022-11-15T20:12:36Z',
              created_by: {
                id: '629982cc-de05-43db-ae16-28f2399c4910',
                name: 'John Smith',
                image: 'http://link.to.image',
              },
              last_used_at: '2022-11-15T20:15:04Z',
              last_used_from_addr: '192.0.2.255',
            },
          ],
        ],
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(ApiKeyCreateRequestSchema)
    .output(ApiKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysKeyId: t.procedure
    .input(
      z.object({
        key_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ApiKeyRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
