import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CategoryAugmentationSchema,
  CategoryInfoOptionsSchema,
  CategoryInfoSchema,
  CategoryMetricsSchema,
  CategorySubscriptionInfoSchema,
  KeywordMatchingTypeSchema,
} from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategoriesImages: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCategoriesTeamId: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(z.array(CategoryInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesTeamId: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        augmentations: z.array(CategoryAugmentationSchema).nullable().exactOptional(),
        color: z.string().nullable().exactOptional(),
        id: z.string().nullable().exactOptional(),
        imageName: z.string().nullable().exactOptional(),
        isDefault: z.boolean().meta({ readOnly: true }).exactOptional(),
        keywordMatching: KeywordMatchingTypeSchema.exactOptional(),
        keywords: z.array(z.string()).nullable().exactOptional(),
        lastMatch: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        options: CategoryInfoOptionsSchema.exactOptional(),
        order: z.int32().exactOptional(),
      }),
    )
    .output(CategoryInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdMetrics: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(z.array(CategoryMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryId: t.procedure
    .input(z.object({ teamId: z.string(), categoryId: z.string() }))
    .output(CategoryInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesTeamIdCategoryId: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        categoryId: z.string(),
        augmentations: z.array(CategoryAugmentationSchema).nullable().exactOptional(),
        color: z.string().nullable().exactOptional(),
        id: z.string().nullable().exactOptional(),
        imageName: z.string().nullable().exactOptional(),
        isDefault: z.boolean().meta({ readOnly: true }).exactOptional(),
        keywordMatching: KeywordMatchingTypeSchema.exactOptional(),
        keywords: z.array(z.string()).nullable().exactOptional(),
        lastMatch: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        options: CategoryInfoOptionsSchema.exactOptional(),
        order: z.int32().exactOptional(),
      }),
    )
    .output(CategoryInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesTeamIdCategoryId: t.procedure
    .input(z.object({ teamId: z.string(), categoryId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryIdMetrics: t.procedure
    .input(z.object({ teamId: z.string(), categoryId: z.string() }))
    .output(CategoryMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryIdSubscriptions: t.procedure
    .input(z.object({ teamId: z.string(), categoryId: z.string() }))
    .output(z.array(CategorySubscriptionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesTeamIdCategoryIdSubscriptions: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        categoryId: z.string(),
        body: z.array(CategorySubscriptionInfoSchema),
      }),
    )
    .output(z.array(CategorySubscriptionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
