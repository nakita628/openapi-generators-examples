import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DisableImportFindingsForProductResponseSchema,
  EnableImportFindingsForProductResponseSchema,
  ListEnabledProductsForImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const productSubscriptionsRouter = t.router({
  deleteProductSubscriptionsProductSubscriptionArn: t.procedure
    .input(v.object({ ProductSubscriptionArn: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(DisableImportFindingsForProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        }),
      ),
    )
    .output(ListEnabledProductsForImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductSubscriptions: t.procedure
    .input(
      v.object({
        ProductArn: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The ARN of the product to enable the integration for.'),
        ),
      }),
    )
    .output(EnableImportFindingsForProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
