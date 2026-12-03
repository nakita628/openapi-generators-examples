import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NoticelistIdSchema, NoticelistSchema } from '../components'

const t = initTRPC.create()

export const noticelistsRouter = t.router({
  getNoticelists: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ Noticelist: Schema.optionalKey(NoticelistSchema) })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNoticelistsViewNoticelistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ noticelistId: NoticelistIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Noticelist: Schema.optionalKey(NoticelistSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticelistsToggleEnableNoticelistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ noticelistId: NoticelistIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Noticelist enabled.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Noticelist enabled.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/noticelists/toggleEnable/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticelistsUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 noticelists.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 noticelists.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/noticelists/update'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
