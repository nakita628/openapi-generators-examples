import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListNotificationsResponseSchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  NotificationSeveritySchema,
  OrderFieldSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
          orderField: OrderFieldSchema,
          topic: v.string(),
          search: v.string(),
          read: v.picklist(['true', 'false']),
          saved: v.picklist(['true', 'false']),
          createdAfter: v.string(),
          minimumSeverity: NotificationSeveritySchema,
        }),
      ),
    )
    .output(ListNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(NotificationSendOptionsSchema)
    .output(v.array(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
