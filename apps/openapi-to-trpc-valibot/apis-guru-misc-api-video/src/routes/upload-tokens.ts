import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TokenCreatePayloadSchema, TokenListResponseSchema, UploadTokenSchema } from '../components'

const t = initTRPC.create()

export const uploadTokensRouter = t.router({
  getUploadTokens: t.procedure
    .input(
      v.object({
        sortBy: v.optional(v.picklist(['createdAt', 'ttl'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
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
    .input(v.object({ uploadToken: v.string() }))
    .output(UploadTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUploadTokensUploadToken: t.procedure
    .input(v.object({ uploadToken: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
