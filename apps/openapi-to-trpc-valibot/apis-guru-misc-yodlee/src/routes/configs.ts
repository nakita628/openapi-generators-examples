import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigsNotificationResponseSchema,
  ConfigsPublicKeyResponseSchema,
  CreateConfigsNotificationEventSchema,
  UpdateConfigsNotificationEventSchema,
} from '../components'

const t = initTRPC.create()

export const configsRouter = t.router({
  getConfigsNotificationsEvents: t.procedure
    .input(
      v.partial(
        v.object({ eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']) }),
      ),
    )
    .output(ConfigsNotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConfigsNotificationsEventsEventName: t.procedure
    .input(
      v.object({
        eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: UpdateConfigsNotificationEventSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsNotificationsEventsEventName: t.procedure
    .input(
      v.object({
        eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: CreateConfigsNotificationEventSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigsNotificationsEventsEventName: t.procedure
    .input(v.object({ eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsPublicKey: t.procedure.output(ConfigsPublicKeyResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
