import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiResponseSchema, DirEntrySchema } from '../components'

const t = initTRPC.create()

export const sharesRouter = t.router({
  getSharesId: t.procedure
    .input(v.object({ id: v.string(), compress: v.optional(v.boolean(), true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesIdFiles: t.procedure.input(v.object({ id: v.string(), path: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharesIdDirs: t.procedure
    .input(v.object({ id: v.string(), path: v.optional(v.string()) }))
    .output(v.array(DirEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesIdFileName: t.procedure
    .input(v.object({ id: v.string(), fileName: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
