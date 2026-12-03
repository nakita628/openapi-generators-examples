import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetTopicsResponseSchema, NotificationSeveritySchema } from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopics: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          read: v.picklist(['true', 'false']),
          saved: v.picklist(['true', 'false']),
          createdAfter: v.string(),
          minimumSeverity: NotificationSeveritySchema,
        }),
      ),
    )
    .output(GetTopicsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
