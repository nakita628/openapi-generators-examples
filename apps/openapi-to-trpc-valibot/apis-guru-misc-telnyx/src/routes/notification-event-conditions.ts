import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NotificationEventConditionSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationEventConditionsRouter = t.router({
  getNotificationEventConditions: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[associated_record_type][eq]': v.optional(
          v.pipe(
            v.picklist(['account', 'phone_number']),
            v.metadata({ examples: ['phone_number'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(NotificationEventConditionSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
