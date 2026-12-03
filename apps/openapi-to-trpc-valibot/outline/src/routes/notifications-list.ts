import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NotificationSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const notificationsListRouter = t.router({
  postNotificationsList: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            eventType: v.pipe(
              v.string(),
              v.description('Filter to notifications of a specific event type.'),
            ),
            archived: v.pipe(
              v.boolean(),
              v.description('When true, only archived notifications are returned.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(NotificationSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
