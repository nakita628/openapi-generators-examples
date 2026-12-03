import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(TemplatesAddRequestSchema))
    .output(Schema.toStandardSchemaV1(TemplatesTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesInfo: t.procedure
    .input(Schema.toStandardSchemaV1(TemplatesInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(TemplatesTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(TemplatesUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(TemplatesTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesPublish: t.procedure
    .input(Schema.toStandardSchemaV1(TemplatesPublishRequestSchema))
    .output(Schema.toStandardSchemaV1(TemplatesTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(TemplatesDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(TemplatesTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesList: t.procedure
    .input(Schema.toStandardSchemaV1(TemplatesListRequestSchema))
    .output(Schema.toStandardSchemaV1(TemplatesListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTimeSeries: t.procedure
    .input(Schema.toStandardSchemaV1(TemplatesTimeSeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(TemplatesTimeSeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesRender: t.procedure
    .input(Schema.toStandardSchemaV1(TemplatesRenderRequestSchema))
    .output(Schema.toStandardSchemaV1(TemplatesRenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
