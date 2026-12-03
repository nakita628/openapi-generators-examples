import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationEventSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationEventsRouter = t.router({
  getNotificationEvents: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationEventSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
