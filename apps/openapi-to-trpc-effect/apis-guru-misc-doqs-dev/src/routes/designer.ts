import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateOrUpdateTemplateRequestSchema,
  FormatSchema,
  OrientationSchema,
  PreviewModelSchema,
  ResponseOkDesignerTemplateSchema,
  ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const designerRouter = t.router({
  getDesignerTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrUpdateTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplatesPreview: t.procedure
    .input(Schema.toStandardSchemaV1(PreviewModelSchema))
    .output(Schema.toStandardSchemaV1(ResponseOkPreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignerTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDesignerTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          components: Schema.Array(Schema.Struct({})),
          css: Schema.String,
          footer_html: Schema.optionalKey(Schema.String),
          format: FormatSchema,
          header_html: Schema.optionalKey(Schema.String),
          name: Schema.String,
          orientation: OrientationSchema,
          preview_payload: Schema.Struct({}),
          template_html: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDesignerTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResponseOkNoneTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplatesIdGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, data: Schema.Struct({}) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
