import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getCategoriesImages: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCategoriesTeamId: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(v.array(CategoryInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesTeamId: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        augmentations: v.optional(v.nullable(v.array(CategoryAugmentationSchema))),
        color: v.optional(v.nullable(v.string())),
        id: v.optional(v.nullable(v.string())),
        imageName: v.optional(v.nullable(v.string())),
        isDefault: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        keywordMatching: v.optional(KeywordMatchingTypeSchema),
        keywords: v.optional(v.nullable(v.array(v.string()))),
        lastMatch: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        name: v.optional(v.nullable(v.string())),
        options: v.optional(CategoryInfoOptionsSchema),
        order: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(CategoryInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdMetrics: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(v.array(CategoryMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryId: t.procedure
    .input(v.object({ teamId: v.string(), categoryId: v.string() }))
    .output(CategoryInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesTeamIdCategoryId: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        categoryId: v.string(),
        augmentations: v.optional(v.nullable(v.array(CategoryAugmentationSchema))),
        color: v.optional(v.nullable(v.string())),
        id: v.optional(v.nullable(v.string())),
        imageName: v.optional(v.nullable(v.string())),
        isDefault: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        keywordMatching: v.optional(KeywordMatchingTypeSchema),
        keywords: v.optional(v.nullable(v.array(v.string()))),
        lastMatch: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        name: v.optional(v.nullable(v.string())),
        options: v.optional(CategoryInfoOptionsSchema),
        order: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(CategoryInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesTeamIdCategoryId: t.procedure
    .input(v.object({ teamId: v.string(), categoryId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryIdMetrics: t.procedure
    .input(v.object({ teamId: v.string(), categoryId: v.string() }))
    .output(CategoryMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryIdSubscriptions: t.procedure
    .input(v.object({ teamId: v.string(), categoryId: v.string() }))
    .output(v.array(CategorySubscriptionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesTeamIdCategoryIdSubscriptions: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        categoryId: v.string(),
        body: v.array(CategorySubscriptionInfoSchema),
      }),
    )
    .output(v.array(CategorySubscriptionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
