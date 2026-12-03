import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GenerateObjectExamplesBodySchema,
  GenerateStateExamplesBodySchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const classificationRouter = t.router({
  getClassificationNameDataset: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationAttributes: t.procedure
    .input(
      v.object({
        object_type: v.optional(v.string()),
        group_by_model: v.optional(v.boolean(), false),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationNameTrain: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameTrain: t.procedure
    .input(v.object({ name: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryDelete: t.procedure
    .input(v.object({ name: v.string(), category: v.string(), body: v.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryReclassify: t.procedure
    .input(v.object({ name: v.string(), category: v.string(), body: v.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassificationNameDatasetOldCategoryRename: t.procedure
    .input(v.object({ name: v.string(), old_category: v.string(), body: v.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategorize: t.procedure
    .input(v.object({ name: v.string(), body: v.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryCreate: t.procedure
    .input(v.object({ name: v.string(), category: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameTrainDelete: t.procedure
    .input(v.object({ name: v.string(), body: v.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationGenerateExamplesState: t.procedure
    .input(GenerateStateExamplesBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationGenerateExamplesObject: t.procedure
    .input(GenerateObjectExamplesBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassificationName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
