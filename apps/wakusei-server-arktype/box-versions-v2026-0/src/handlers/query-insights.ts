import { os } from '@orpc/server'
import { QueryInsightsRequestBodySchema, QueryInsightsSchema } from '../components'

export const postQueryInsights = os
  .route({
    method: 'POST',
    path: '/query_insights',
    tags: ['Query'],
    summary: 'Create insights for Box items',
    description:
      'Computes aggregated metrics over Box items matching a query predicate.\nFilters are applied first, followed by optional grouping, after which the\nrequested metrics (such as `sum`, `avg`, `min`, `max`, and `count`) are\ncomputed for each resulting group or over the entire filtered dataset.',
    successDescription: 'Returns the computed insight entries.',
  })
  .input(QueryInsightsRequestBodySchema)
  .output(QueryInsightsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
