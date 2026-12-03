import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddrecurrenceitemRequestSchema,
  ReindexrecurrenceRequestSchema,
  UpdaterecurrenceRequestSchema,
  UpdaterecurrencesettingsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['{{email}}'] })
          .exactOptional(),
        cycleStatus: z
          .string()
          .meta({ examples: ['{{cycleStatus}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptions: t.procedure.input(UpdaterecurrenceRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsMe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSubscriptionsSettings: t.procedure
    .input(UpdaterecurrencesettingsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceId: t.procedure
    .input(z.object({ recurrenceId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsRecurrenceId: t.procedure
    .input(
      z.object({
        recurrenceId: z.string(),
        deliveryDay: z.int32(),
        deliveryWeekday: z.string(),
        status: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceIdAddresses: t.procedure
    .input(z.object({ recurrenceId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsRecurrenceIdItems: t.procedure
    .input(
      z.object({
        recurrenceId: z.string(),
        body: z.array(AddrecurrenceitemRequestSchema).meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsRecurrenceIdReindex: t.procedure
    .input(
      z.object({
        recurrenceId: z.string(),
        body: z.array(ReindexrecurrenceRequestSchema).meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceidAccounts: t.procedure
    .input(z.object({ recurrenceid: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
