import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const noticesRouter = t.router({
  getNotices: t.procedure
    .input(z.object({ include_hidden: z.boolean().default(false).exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNoticesStats: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNoticesMutedChecks: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteNoticesHidden: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNoticesNoticeIdAcknowledge: t.procedure
    .input(z.object({ notice_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticesNoticeIdMute: t.procedure
    .input(z.object({ notice_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNoticesNoticeIdHidden: t.procedure
    .input(z.object({ notice_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
