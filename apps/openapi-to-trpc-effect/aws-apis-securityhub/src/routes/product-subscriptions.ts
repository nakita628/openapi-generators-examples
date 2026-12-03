import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableImportFindingsForProductResponseSchema,
  EnableImportFindingsForProductResponseSchema,
  ListEnabledProductsForImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const productSubscriptionsRouter = t.router({
  deleteProductSubscriptionsProductSubscriptionArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ProductSubscriptionArn: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisableImportFindingsForProductResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEnabledProductsForImportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ProductArn: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The ARN of the product to enable the integration for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnableImportFindingsForProductResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
