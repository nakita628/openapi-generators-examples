import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CobrandLoginRequestSchema,
  CobrandLoginResponseSchema,
  CobrandNotificationResponseSchema,
  CobrandPublicKeyResponseSchema,
  CreateCobrandNotificationEventSchema,
  UpdateCobrandNotificationEventSchema,
} from '../components'

const t = initTRPC.create()

export const cobrandRouter = t.router({
  getCobrandConfigNotificationsEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.optionalKey(
            Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CobrandNotificationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCobrandConfigNotificationsEventsEventName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
          event: UpdateCobrandNotificationEventSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCobrandConfigNotificationsEventsEventName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
          event: CreateCobrandNotificationEventSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCobrandConfigNotificationsEventsEventName: t.procedure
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
  postCobrandLogin: t.procedure
    .input(Schema.toStandardSchemaV1(CobrandLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(CobrandLoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCobrandLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCobrandPublicKey: t.procedure
    .output(Schema.toStandardSchemaV1(CobrandPublicKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
