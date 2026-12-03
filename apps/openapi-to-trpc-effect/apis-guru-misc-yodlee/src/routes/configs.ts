import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.optionalKey(
            Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigsNotificationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConfigsNotificationsEventsEventName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
          event: UpdateConfigsNotificationEventSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsNotificationsEventsEventName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
          event: CreateConfigsNotificationEventSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigsNotificationsEventsEventName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsPublicKey: t.procedure
    .output(Schema.toStandardSchemaV1(ConfigsPublicKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
