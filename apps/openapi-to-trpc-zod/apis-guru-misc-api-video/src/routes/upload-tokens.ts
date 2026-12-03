import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TokenCreatePayloadSchema, TokenListResponseSchema, UploadTokenSchema } from '../components'

const t = initTRPC.create()

export const uploadTokensRouter = t.router({
  getUploadTokens: t.procedure
    .input(
      z.object({
        sortBy: z.enum(['createdAt', 'ttl']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
      }),
    )
    .output(TokenListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadTokens: t.procedure
    .input(TokenCreatePayloadSchema)
    .output(UploadTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadTokensUploadToken: t.procedure
    .input(z.object({ uploadToken: z.string() }))
    .output(UploadTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUploadTokensUploadToken: t.procedure
    .input(z.object({ uploadToken: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
