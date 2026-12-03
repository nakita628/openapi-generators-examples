import { os } from '@orpc/server'
import * as v from 'valibot'

export const getUsageReport = os
  .route({
    method: 'GET',
    path: '/usage-report',
    tags: ['organization'],
    summary: 'Retrieve organization usage reports',
    description: 'Returns aggregated usage reports for an organization',
    successDescription: '200',
  })
  .input(v.object({ period: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        usage: v.array(
          v.pipe(
            v.partial(
              v.object({
                from: v.pipe(
                  v.string(),
                  v.description('Period Start Date'),
                  v.metadata({ readOnly: true }),
                ),
                to: v.pipe(
                  v.string(),
                  v.description('Period End Date'),
                  v.metadata({ readOnly: true }),
                ),
                product: v.pipe(
                  v.string(),
                  v.description('Product'),
                  v.metadata({ readOnly: true }),
                ),
                variable: v.pipe(
                  v.string(),
                  v.description('Variable'),
                  v.metadata({ readOnly: true }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('Description'),
                  v.metadata({ readOnly: true }),
                ),
                quantity: v.pipe(
                  v.string(),
                  v.description('Quantity'),
                  v.metadata({ readOnly: true }),
                ),
                unit: v.pipe(v.string(), v.description('Unit'), v.metadata({ readOnly: true })),
              }),
            ),
            v.description('Usage'),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
