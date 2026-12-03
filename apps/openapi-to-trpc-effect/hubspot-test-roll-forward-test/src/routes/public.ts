import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TestListWidgetResponseSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicApiVersioningTest202609Widgets: t.procedure
    .output(Schema.toStandardSchemaV1(TestListWidgetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiVersioningTest202609Widgets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })))
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          body: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
