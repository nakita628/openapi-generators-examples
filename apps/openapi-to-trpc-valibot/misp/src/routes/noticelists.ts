import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NoticelistIdSchema, NoticelistSchema } from '../components'

const t = initTRPC.create()

export const noticelistsRouter = t.router({
  getNoticelists: t.procedure
    .output(v.array(v.partial(v.object({ Noticelist: NoticelistSchema }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNoticelistsViewNoticelistId: t.procedure
    .input(v.object({ noticelistId: NoticelistIdSchema }))
    .output(v.partial(v.object({ Noticelist: NoticelistSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticelistsToggleEnableNoticelistId: t.procedure
    .input(v.object({ noticelistId: NoticelistIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/toggleEnable/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticelistsUpdate: t.procedure
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 noticelists.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 noticelists.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/update'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
