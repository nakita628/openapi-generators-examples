import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TestListWidgetResponseSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicApiVersioningTest202609Widgets: t.procedure
    .output(TestListWidgetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiVersioningTest202609Widgets: t.procedure
    .input(z.string().meta({ examples: [null] }))
    .output(z.string().meta({ examples: [null] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(z.object({ widgetId: z.string().meta({ examples: [null] }) }))
    .output(z.string().meta({ examples: [null] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(
      z.object({
        widgetId: z.string().meta({ examples: [null] }),
        body: z.string().meta({ examples: [null] }),
      }),
    )
    .output(z.string().meta({ examples: [null] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(z.object({ widgetId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
