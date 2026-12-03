import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DisableImportFindingsForProductResponseSchema,
  EnableImportFindingsForProductResponseSchema,
  ListEnabledProductsForImportResponseSchema,
} from '../components'

export const deleteProductSubscriptionsProductSubscriptionArn = os
  .route({
    method: 'DELETE',
    path: '/productSubscriptions/{ProductSubscriptionArn}',
    description:
      'Disables the integration of the specified product with Security Hub. After the integration is disabled, findings from that product are no longer sent to Security Hub.',
    successDescription: 'Success',
  })
  .input(z.object({ ProductSubscriptionArn: z.string().regex(/.*\S.*/) }))
  .output(DisableImportFindingsForProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductSubscriptions = os
  .route({
    method: 'GET',
    path: '/productSubscriptions',
    description:
      'Lists all findings-generating solutions (products) that you are subscribed to receive findings from in Security Hub.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListEnabledProductsForImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProductSubscriptions = os
  .route({
    method: 'POST',
    path: '/productSubscriptions',
    description:
      '<p>Enables the integration of a partner product with Security Hub. Integrated products send findings to Security Hub.</p> <p>When you enable a product integration, a permissions policy that grants permission for the product to send findings to Security Hub is applied.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ProductArn: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The ARN of the product to enable the integration for.' }),
    }),
  )
  .output(EnableImportFindingsForProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
