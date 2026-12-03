import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUsageReport = os
  .route({
    method: 'GET',
    path: '/usage-report',
    tags: ['organization'],
    summary: 'Retrieve organization usage reports',
    description: 'Returns aggregated usage reports for an organization',
    successDescription: '200',
  })
  .input(type({ 'period?': type('string') }))
  .output(
    type({
      'usage?': type(
        type({
          'from?': type('string').describe('Period Start Date'),
          'to?': type('string').describe('Period End Date'),
          'product?': type('string').describe('Product'),
          'variable?': type('string').describe('Variable'),
          'description?': type('string').describe('Description'),
          'quantity?': type('string').describe('Quantity'),
          'unit?': type('string').describe('Unit'),
        }).describe('Usage'),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
