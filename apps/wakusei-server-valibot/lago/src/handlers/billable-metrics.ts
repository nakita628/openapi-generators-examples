import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BillableMetricBaseInputSchema,
  BillableMetricCreateInputSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricEvaluateExpressionResultSchema,
  BillableMetricSchema,
  BillableMetricsPaginatedSchema,
} from '../components'

export const getBillableMetrics = os
  .route({
    method: 'GET',
    path: '/billable_metrics',
    tags: ['billable_metrics'],
    summary: 'List all billable metrics',
    description:
      'This endpoint retrieves all existing billable metrics that represent pricing components of your application.',
    successDescription: 'List of billable metrics',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
    }),
  )
  .output(BillableMetricsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillableMetrics = os
  .route({
    method: 'POST',
    path: '/billable_metrics',
    tags: ['billable_metrics'],
    summary: 'Create a billable metric',
    description:
      'This endpoint creates a new billable metric representing a pricing component of your application.',
    successDescription: 'Billable metric created',
  })
  .input(BillableMetricCreateInputSchema)
  .output(BillableMetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillableMetricsEvaluateExpression = os
  .route({
    method: 'POST',
    path: '/billable_metrics/evaluate_expression',
    tags: ['billable_metrics'],
    summary: 'Evaluate an expression for a billable metric',
    description:
      'This endpoint evaluates an expression against a test event. Use it to check an expression before you set it on a billable metric.',
    successDescription: 'Billable metric expression evaluation result',
  })
  .input(BillableMetricEvaluateExpressionInputSchema)
  .output(BillableMetricEvaluateExpressionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillableMetricsCode = os
  .route({
    method: 'GET',
    path: '/billable_metrics/{code}',
    tags: ['billable_metrics'],
    summary: 'Retrieve a billable metric',
    description:
      'This endpoint retrieves an existing billable metric that represents a pricing component of your application. The billable metric is identified by its unique code.',
    successDescription: 'Billable metric',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }))
  .output(BillableMetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillableMetricsCode = os
  .route({
    method: 'PUT',
    path: '/billable_metrics/{code}',
    tags: ['billable_metrics'],
    summary: 'Update a billable metric',
    description:
      'This endpoint updates an existing billable metric representing a pricing component of your application.\n\nOnce the billable metric is used by a plan charge, only `name`, `description` and `filters` are applied. The other fields are ignored.',
    successDescription: 'Billable metric updated',
  })
  .input(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })),
      billable_metric: BillableMetricBaseInputSchema,
    }),
  )
  .output(BillableMetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBillableMetricsCode = os
  .route({
    method: 'DELETE',
    path: '/billable_metrics/{code}',
    tags: ['billable_metrics'],
    summary: 'Delete a billable metric',
    description:
      'This endpoint deletes an existing billable metric representing a pricing component of your application.',
    successDescription: 'Billable metric deleted',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }))
  .output(BillableMetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
