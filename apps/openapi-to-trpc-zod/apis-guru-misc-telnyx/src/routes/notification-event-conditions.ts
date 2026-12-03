import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationEventConditionSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationEventConditionsRouter = t.router({
  getNotificationEventConditions: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[associated_record_type][eq]': z
          .enum(['account', 'phone_number'])
          .meta({ examples: ['phone_number'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationEventConditionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
