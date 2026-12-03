import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceTokenListSchema, ResourceTokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensBucketsBucketIdFilesFileId: t.procedure
    .input(v.object({ bucketId: v.string(), fileId: v.string(), queries: v.optional(v.string()) }))
    .output(ResourceTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensBucketsBucketIdFilesFileId: t.procedure
    .input(
      v.object({
        bucketId: v.string(),
        fileId: v.string(),
        expire: v.optional(v.pipe(v.string(), v.description('Token expiry date'))),
      }),
    )
    .output(ResourceTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenId: t.procedure
    .input(v.object({ tokenId: v.string() }))
    .output(ResourceTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenId: t.procedure.input(v.object({ tokenId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTokensTokenId: t.procedure
    .input(
      v.object({
        tokenId: v.string(),
        expire: v.optional(v.pipe(v.string(), v.description('File token expiry date'))),
      }),
    )
    .output(ResourceTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
