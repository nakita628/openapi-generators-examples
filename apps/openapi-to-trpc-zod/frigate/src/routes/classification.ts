import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GenerateObjectExamplesBodySchema,
  GenerateStateExamplesBodySchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const classificationRouter = t.router({
  getClassificationNameDataset: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationAttributes: t.procedure
    .input(
      z.object({
        object_type: z.string().exactOptional(),
        group_by_model: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationNameTrain: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameTrain: t.procedure
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryDelete: t.procedure
    .input(z.object({ name: z.string(), category: z.string(), body: z.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryReclassify: t.procedure
    .input(z.object({ name: z.string(), category: z.string(), body: z.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassificationNameDatasetOldCategoryRename: t.procedure
    .input(z.object({ name: z.string(), old_category: z.string(), body: z.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategorize: t.procedure
    .input(z.object({ name: z.string(), body: z.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryCreate: t.procedure
    .input(z.object({ name: z.string(), category: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameTrainDelete: t.procedure
    .input(z.object({ name: z.string(), body: z.any() }))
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
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
