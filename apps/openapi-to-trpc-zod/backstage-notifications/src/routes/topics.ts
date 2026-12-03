import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTopicsResponseSchema, NotificationSeveritySchema } from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopics: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        read: z.enum(['true', 'false']).exactOptional(),
        saved: z.enum(['true', 'false']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        minimumSeverity: NotificationSeveritySchema.exactOptional(),
      }),
    )
    .output(GetTopicsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
