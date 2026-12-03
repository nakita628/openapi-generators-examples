import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceTokenListSchema, ResourceTokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensBucketsBucketIdFilesFileId: t.procedure
    .input(
      z.object({ bucketId: z.string(), fileId: z.string(), queries: z.string().exactOptional() }),
    )
    .output(ResourceTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensBucketsBucketIdFilesFileId: t.procedure
    .input(
      z.object({
        bucketId: z.string(),
        fileId: z.string(),
        expire: z.string().meta({ description: 'Token expiry date' }).exactOptional(),
      }),
    )
    .output(ResourceTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenId: t.procedure
    .input(z.object({ tokenId: z.string() }))
    .output(ResourceTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenId: t.procedure.input(z.object({ tokenId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTokensTokenId: t.procedure
    .input(
      z.object({
        tokenId: z.string(),
        expire: z.string().meta({ description: 'File token expiry date' }).exactOptional(),
      }),
    )
    .output(ResourceTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
