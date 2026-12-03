import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Array(ApiKeysListResponseItemSchema).annotate({
          jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(ApiKeyCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiKeyCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeyRevokeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
