import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        eventName: z.enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']).exactOptional(),
      }),
    )
    .output(ConfigsNotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConfigsNotificationsEventsEventName: t.procedure
    .input(
      z.object({
        eventName: z.enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: UpdateConfigsNotificationEventSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsNotificationsEventsEventName: t.procedure
    .input(
      z.object({
        eventName: z.enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: CreateConfigsNotificationEventSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigsNotificationsEventsEventName: t.procedure
    .input(z.object({ eventName: z.enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsPublicKey: t.procedure.output(ConfigsPublicKeyResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
