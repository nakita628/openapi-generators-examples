import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateServiceMetricsTaskRequestSchema,
  CustomerServiceMetricTaskCollectionSchema,
  ServiceMetricsTaskSchema,
} from '../components'

export const getCustomerServiceMetricTask = os
  .route({
    method: 'GET',
    path: '/customer_service_metric_task',
    tags: ['customer_service_metric_task'],
    description:
      'Use this method to return an array of customer service metric tasks. You can limit the tasks returned by specifying a date range. </p> <p> <span class="tablenote"><strong>Note:</strong> You can pass in either the <code>look_back_days </code>or<code> date_range</code>, but not both.</span></p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      date_range: v.optional(v.string()),
      feed_type: v.optional(v.string()),
      limit: v.optional(v.string()),
      look_back_days: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(CustomerServiceMetricTaskCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomerServiceMetricTask = os
  .route({
    method: 'POST',
    path: '/customer_service_metric_task',
    tags: ['customer_service_metric_task'],
    description:
      '<p>Use this method to create a customer service metrics download task with filter criteria for the customer service metrics report. When using this method, specify the <strong>feedType</strong> and <strong>filterCriteria</strong> including both <strong>evaluationMarketplaceId</strong> and <strong>customerServiceMetricType</strong> for the report. The method returns the location response header containing the call URI to use with <strong>getCustomerServiceMetricTask</strong> to retrieve status and details on the task.</p><p>Only CURRENT Customer Service Metrics reports can be generated with the Sell Feed API. PROJECTED reports are not supported at this time. See the <a href="/api-docs/sell/analytics/resources/customer_service_metric/methods/getCustomerServiceMetric">getCustomerServiceMetric</a> method document in the Analytics API for more information about these two types of reports.</p><p><span class="tablenote"><strong>Note:</strong> Before calling this API, retrieve the summary of the seller\'s performance and rating for the customer service metric by calling <strong>getCustomerServiceMetric</strong> (part of the <a href="/api-docs/sell/analytics/resources/methods">Analytics API</a>). You can then populate the create task request fields with the values from the response. This technique eliminates failed tasks that request a report for a <strong>customerServiceMetricType</strong> and <strong>evaluationMarketplaceId</strong> that are without evaluation.</span></p>',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(CreateServiceMetricsTaskRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomerServiceMetricTaskTaskId = os
  .route({
    method: 'GET',
    path: '/customer_service_metric_task/{task_id}',
    tags: ['customer_service_metric_task'],
    description:
      '<p>Use this method to retrieve customer service metric task details for the specified task. The input is <strong>task_id</strong>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ task_id: v.string() }))
  .output(ServiceMetricsTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
