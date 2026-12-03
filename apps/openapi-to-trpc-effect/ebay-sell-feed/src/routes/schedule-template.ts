import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ScheduleTemplateCollectionSchema, ScheduleTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const scheduleTemplateRouter = t.router({
  getScheduleTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_type: Schema.String,
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleTemplateCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduleTemplateScheduleTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schedule_template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScheduleTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
