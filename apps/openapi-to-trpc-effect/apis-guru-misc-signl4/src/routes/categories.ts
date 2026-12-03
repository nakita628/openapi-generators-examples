import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getCategoriesImages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CategoryInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          augmentations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CategoryAugmentationSchema)),
          ),
          color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          imageName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          isDefault: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          keywordMatching: Schema.optionalKey(KeywordMatchingTypeSchema),
          keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          lastMatch: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          options: Schema.optionalKey(CategoryInfoOptionsSchema),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CategoryMetricsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesTeamIdCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          categoryId: Schema.String,
          augmentations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CategoryAugmentationSchema)),
          ),
          color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          imageName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          isDefault: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          keywordMatching: Schema.optionalKey(KeywordMatchingTypeSchema),
          keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          lastMatch: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          options: Schema.optionalKey(CategoryInfoOptionsSchema),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesTeamIdCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryIdMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesTeamIdCategoryIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          categoryId: Schema.String,
          body: Schema.Array(CategorySubscriptionInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
