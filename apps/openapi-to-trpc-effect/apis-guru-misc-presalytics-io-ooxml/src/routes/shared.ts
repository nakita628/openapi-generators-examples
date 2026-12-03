import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SharedColorTransformationAttributesSchema,
  SharedColorTransformationsSchema,
  SharedColorTypesSchema,
  SharedDashTypesSchema,
  SharedEffectAttributesSchema,
  SharedEffectTypesSchema,
  SharedEffectsSchema,
  SharedFillMapSchema,
  SharedFillTypesSchema,
  SharedGradientFillsSchema,
  SharedGradientStopsSchema,
  SharedImageFillsSchema,
  SharedLineEndSizesSchema,
  SharedLineEndTypesSchema,
  SharedLinesSchema,
  SharedParagraphSchema,
  SharedSolidFillsSchema,
  SharedTextContainerSchema,
  SharedTextSchema,
} from '../components'

const t = initTRPC.create()

export const SharedRouter = t.router({
  getSharedColorTransformationAttributesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedColorTransformationAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTransformationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedColorTransformationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SharedColorTypesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTypesTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(SharedColorTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedColorTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedDashTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SharedDashTypesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedDashTypesTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(SharedDashTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedDashTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedDashTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectAttributesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedEffectAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SharedEffectTypesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectTypesTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(SharedEffectTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedEffectTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedEffectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillMapId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedFillMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SharedFillTypesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillTypesTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(SharedFillTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedFillTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedGradientFillsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedGradientFillsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedGradientStopsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedGradientStopsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedImageFillsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedImageFillsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndSizes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SharedLineEndSizesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndSizesTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(SharedLineEndSizesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndSizesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedLineEndSizesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SharedLineEndTypesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndTypesTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(SharedLineEndTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedLineEndTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLinesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedLinesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedParagraphId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedParagraphSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedSolidFillsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedSolidFillsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedTextId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedTextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedTextContainerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SharedTextContainerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
