import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const notificationsListRouter = t.router({
  postNotificationsList: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          eventType: z
            .string()
            .meta({ description: 'Filter to notifications of a specific event type.' })
            .exactOptional(),
          archived: z
            .boolean()
            .meta({ description: 'When true, only archived notifications are returned.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(NotificationSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
