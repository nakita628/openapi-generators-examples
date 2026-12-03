import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ScheduleTemplateCollectionSchema, ScheduleTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const scheduleTemplateRouter = t.router({
  getScheduleTemplate: t.procedure
    .input(
      z.object({
        feed_type: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(ScheduleTemplateCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduleTemplateScheduleTemplateId: t.procedure
    .input(z.object({ schedule_template_id: z.string() }))
    .output(ScheduleTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
