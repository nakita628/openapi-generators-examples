import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TestListWidgetResponseSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicApiVersioningTest202609Widgets: t.procedure
    .output(TestListWidgetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiVersioningTest202609Widgets: t.procedure
    .input(v.pipe(v.string(), v.metadata({ examples: [null] })))
    .output(v.pipe(v.string(), v.metadata({ examples: [null] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(v.pipe(v.string(), v.metadata({ examples: [null] })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(
      v.object({
        widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        body: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ examples: [null] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
