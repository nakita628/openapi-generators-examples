import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceTokenListSchema, ResourceTokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensBucketsBucketIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String,
          fileId: Schema.String,
          queries: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceTokenListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensBucketsBucketIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String,
          fileId: Schema.String,
          expire: Schema.optionalKey(Schema.String.annotate({ description: 'Token expiry date' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTokensTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokenId: Schema.String,
          expire: Schema.optionalKey(
            Schema.String.annotate({ description: 'File token expiry date' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
