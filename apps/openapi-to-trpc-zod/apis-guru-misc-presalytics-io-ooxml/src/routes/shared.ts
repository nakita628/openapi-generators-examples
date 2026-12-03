import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.uuid() }))
    .output(SharedColorTransformationAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTransformationsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedColorTransformationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTypes: t.procedure.output(z.array(SharedColorTypesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedColorTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(SharedColorTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(SharedColorTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedDashTypes: t.procedure.output(z.array(SharedDashTypesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedDashTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(SharedDashTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedDashTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(SharedDashTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectAttributesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedEffectAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectTypes: t.procedure.output(z.array(SharedEffectTypesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedEffectTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(SharedEffectTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(SharedEffectTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedEffectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillMapId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedFillMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillTypes: t.procedure.output(z.array(SharedFillTypesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedFillTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(SharedFillTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(SharedFillTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedGradientFillsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedGradientFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedGradientStopsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedGradientStopsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedImageFillsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedImageFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndSizes: t.procedure.output(z.array(SharedLineEndSizesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedLineEndSizesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(SharedLineEndSizesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndSizesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(SharedLineEndSizesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndTypes: t.procedure.output(z.array(SharedLineEndTypesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedLineEndTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(SharedLineEndTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(SharedLineEndTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLinesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedLinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedParagraphId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedParagraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedSolidFillsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedSolidFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedTextId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedTextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedTextContainerId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedTextContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
