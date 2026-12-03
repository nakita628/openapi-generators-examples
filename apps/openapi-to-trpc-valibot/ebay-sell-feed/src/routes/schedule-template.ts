import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ScheduleTemplateCollectionSchema, ScheduleTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const scheduleTemplateRouter = t.router({
  getScheduleTemplate: t.procedure
    .input(
      v.object({
        feed_type: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(ScheduleTemplateCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduleTemplateScheduleTemplateId: t.procedure
    .input(v.object({ schedule_template_id: v.string() }))
    .output(ScheduleTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
