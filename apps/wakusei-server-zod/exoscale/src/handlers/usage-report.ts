import { os } from '@orpc/server'
import * as z from 'zod'

export const getUsageReport = os
  .route({
    method: 'GET',
    path: '/usage-report',
    tags: ['organization'],
    summary: 'Retrieve organization usage reports',
    description: 'Returns aggregated usage reports for an organization',
    successDescription: '200',
  })
  .input(z.object({ period: z.string().exactOptional() }))
  .output(
    z.object({
      usage: z
        .array(
          z
            .object({
              from: z
                .string()
                .meta({ description: 'Period Start Date', readOnly: true })
                .exactOptional(),
              to: z
                .string()
                .meta({ description: 'Period End Date', readOnly: true })
                .exactOptional(),
              product: z.string().meta({ description: 'Product', readOnly: true }).exactOptional(),
              variable: z
                .string()
                .meta({ description: 'Variable', readOnly: true })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'Description', readOnly: true })
                .exactOptional(),
              quantity: z
                .string()
                .meta({ description: 'Quantity', readOnly: true })
                .exactOptional(),
              unit: z.string().meta({ description: 'Unit', readOnly: true }).exactOptional(),
            })
            .meta({ description: 'Usage' }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
