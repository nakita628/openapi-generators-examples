import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseSchema, DirEntrySchema } from '../components'

const t = initTRPC.create()

export const sharesRouter = t.router({
  getSharesId: t.procedure
    .input(z.object({ id: z.string(), compress: z.boolean().default(true).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesIdFiles: t.procedure.input(z.object({ id: z.string(), path: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharesIdDirs: t.procedure
    .input(z.object({ id: z.string(), path: z.string().exactOptional() }))
    .output(z.array(DirEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesIdFileName: t.procedure
    .input(z.object({ id: z.string(), fileName: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
