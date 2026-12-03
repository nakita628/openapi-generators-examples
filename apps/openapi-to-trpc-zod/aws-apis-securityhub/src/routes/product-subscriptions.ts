import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DisableImportFindingsForProductResponseSchema,
  EnableImportFindingsForProductResponseSchema,
  ListEnabledProductsForImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const productSubscriptionsRouter = t.router({
  deleteProductSubscriptionsProductSubscriptionArn: t.procedure
    .input(z.object({ ProductSubscriptionArn: z.string().regex(/.*\S.*/) }))
    .output(DisableImportFindingsForProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductSubscriptions: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListEnabledProductsForImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductSubscriptions: t.procedure
    .input(
      z.object({
        ProductArn: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The ARN of the product to enable the integration for.' }),
      }),
    )
    .output(EnableImportFindingsForProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
