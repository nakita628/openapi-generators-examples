import { initTRPC, TRPCError } from '@trpc/server'
import {
  TemplatesAddRequestSchema,
  TemplatesDeleteRequestSchema,
  TemplatesInfoRequestSchema,
  TemplatesListRequestSchema,
  TemplatesListResponseSchema,
  TemplatesPublishRequestSchema,
  TemplatesRenderRequestSchema,
  TemplatesRenderResponseSchema,
  TemplatesTemplateSchema,
  TemplatesTimeSeriesRequestSchema,
  TemplatesTimeSeriesResponseSchema,
  TemplatesUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  postTemplatesAdd: t.procedure
    .input(TemplatesAddRequestSchema)
    .output(TemplatesTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesInfo: t.procedure
    .input(TemplatesInfoRequestSchema)
    .output(TemplatesTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesUpdate: t.procedure
    .input(TemplatesUpdateRequestSchema)
    .output(TemplatesTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesPublish: t.procedure
    .input(TemplatesPublishRequestSchema)
    .output(TemplatesTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesDelete: t.procedure
    .input(TemplatesDeleteRequestSchema)
    .output(TemplatesTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesList: t.procedure
    .input(TemplatesListRequestSchema)
    .output(TemplatesListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTimeSeries: t.procedure
    .input(TemplatesTimeSeriesRequestSchema)
    .output(TemplatesTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesRender: t.procedure
    .input(TemplatesRenderRequestSchema)
    .output(TemplatesRenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
