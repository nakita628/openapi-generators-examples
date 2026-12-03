import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        eventName: z.enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']).exactOptional(),
      }),
    )
    .output(CobrandNotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCobrandConfigNotificationsEventsEventName: t.procedure
    .input(
      z.object({
        eventName: z.enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: UpdateCobrandNotificationEventSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCobrandConfigNotificationsEventsEventName: t.procedure
    .input(
      z.object({
        eventName: z.enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: CreateCobrandNotificationEventSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCobrandConfigNotificationsEventsEventName: t.procedure
    .input(z.object({ eventName: z.enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCobrandLogin: t.procedure
    .input(CobrandLoginRequestSchema)
    .output(CobrandLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCobrandLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCobrandPublicKey: t.procedure.output(CobrandPublicKeyResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
