import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
          cycleStatus: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{cycleStatus}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(UpdaterecurrenceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsMe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSubscriptionsSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdaterecurrencesettingsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsRecurrenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recurrenceId: Schema.String,
          deliveryDay: Schema.Number.check(Schema.isInt32()),
          deliveryWeekday: Schema.String,
          status: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceIdAddresses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsRecurrenceIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recurrenceId: Schema.String,
          body: Schema.Array(AddrecurrenceitemRequestSchema).annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsRecurrenceIdReindex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recurrenceId: Schema.String,
          body: Schema.Array(ReindexrecurrenceRequestSchema).annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceidAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recurrenceid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
