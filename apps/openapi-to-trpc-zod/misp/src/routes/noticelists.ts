import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NoticelistIdSchema, NoticelistSchema } from '../components'

const t = initTRPC.create()

export const noticelistsRouter = t.router({
  getNoticelists: t.procedure
    .output(z.array(z.object({ Noticelist: NoticelistSchema.exactOptional() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNoticelistsViewNoticelistId: t.procedure
    .input(z.object({ noticelistId: NoticelistIdSchema }))
    .output(z.object({ Noticelist: NoticelistSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticelistsToggleEnableNoticelistId: t.procedure
    .input(z.object({ noticelistId: NoticelistIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Noticelist enabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Noticelist enabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/noticelists/toggleEnable/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticelistsUpdate: t.procedure
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 1 noticelists.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 1 noticelists.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/noticelists/update'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
