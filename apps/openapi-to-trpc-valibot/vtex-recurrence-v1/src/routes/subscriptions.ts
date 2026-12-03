import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] })),
          cycleStatus: v.pipe(v.string(), v.metadata({ examples: ['{{cycleStatus}}'] })),
        }),
      ),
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
    .input(v.object({ recurrenceId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsRecurrenceId: t.procedure
    .input(
      v.object({
        recurrenceId: v.string(),
        deliveryDay: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        deliveryWeekday: v.string(),
        status: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceIdAddresses: t.procedure
    .input(v.object({ recurrenceId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsRecurrenceIdItems: t.procedure
    .input(
      v.object({
        recurrenceId: v.string(),
        body: v.pipe(v.array(AddrecurrenceitemRequestSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsRecurrenceIdReindex: t.procedure
    .input(
      v.object({
        recurrenceId: v.string(),
        body: v.pipe(v.array(ReindexrecurrenceRequestSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceidAccounts: t.procedure
    .input(v.object({ recurrenceid: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
