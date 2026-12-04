import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { APIKeySchema, APIKeyScopeSchema, ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const apikeysRouter = t.router({
  getApikeys: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    )
    .output(v.array(APIKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApikeys: t.procedure
    .input(APIKeySchema)
    .output(
      v.partial(
        v.object({
          mesage: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'API key created. This is the only time the API key is visible, please save it.',
              ],
            }),
          ),
          key: v.pipe(v.string(), v.description('generated API key')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApikeysId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(APIKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApikeysId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('User friendly key name'))),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
            ),
          ),
        ),
        scope: v.optional(APIKeyScopeSchema),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('creation time as unix timestamp in milliseconds'),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('last update time as unix timestamp in milliseconds'),
          ),
        ),
        last_use_at: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
            ),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('expiration time as unix timestamp in milliseconds'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('optional description'))),
        user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
            ),
          ),
        ),
        admin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
            ),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApikeysId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
