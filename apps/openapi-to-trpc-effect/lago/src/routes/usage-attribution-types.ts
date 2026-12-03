import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UsageAttributionTypeBaseInputSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypeSchema,
  UsageAttributionTypesPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const usageAttributionTypesRouter = t.router({
  getUsageAttributionTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          role: Schema.optionalKey(UsageAttributionTypeRoleEnumSchema),
          search_term: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['team'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageAttributionTypesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageAttributionTypes: t.procedure
    .input(Schema.toStandardSchemaV1(UsageAttributionTypeCreateInputSchema))
    .output(Schema.toStandardSchemaV1(UsageAttributionTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageAttributionTypesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['team'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageAttributionTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsageAttributionTypesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['team'] }),
          usage_attribution_type: UsageAttributionTypeBaseInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageAttributionTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageAttributionTypesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['team'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageAttributionTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
