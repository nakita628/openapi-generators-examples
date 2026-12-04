import { os } from '@orpc/server'
import * as v from 'valibot'

export const getReportReportStatusReportId = os
  .route({
    method: 'GET',
    path: '/report/reportStatus/{reportId}',
    tags: ['Report'],
    summary: 'Get report status by ID',
    description: "Retrieves the Subscription's report status, filtering by its reportId.",
  })
  .input(v.object({ reportId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportSubscriptionsByDate = os
  .route({
    method: 'GET',
    path: '/report/subscriptionsByDate',
    tags: ['Report'],
    summary: 'Retrieve Subscription report by date',
    description: 'Retrieves a report with the subscriptions created at the date interval requested',
  })
  .input(
    v.object({
      requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
      beginDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [20190101],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [20190101] }),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [20190701],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [20190701] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportSubscriptionsByStatus = os
  .route({
    method: 'GET',
    path: '/report/subscriptionsByStatus',
    tags: ['Report'],
    summary: 'Retrieve Subscription report by Status',
    description:
      "Retrieves Subscriptions' reports, filtering by status. The report will be sent by email, to the address inserted in the API's path.",
  })
  .input(
    v.object({
      requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [1],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportSubscriptionsOrderByDate = os
  .route({
    method: 'GET',
    path: '/report/subscriptionsOrderByDate',
    tags: ['Report'],
    summary: 'Retrieve Subscription report by order date',
    description:
      'Retrieves a report regarding the Subscriptions created during the date interval of orders.',
  })
  .input(
    v.object({
      requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
      beginDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [20190101],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [20190101] }),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [20190701],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [20190701] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportSubscriptionsScheduled = os
  .route({
    method: 'GET',
    path: '/report/subscriptionsScheduled',
    tags: ['Report'],
    summary: 'Retrieve Subscription report by schedule',
    description:
      'Retrieves a report regarding the Subscriptions scheduled to execute at the date interval requested',
  })
  .input(
    v.object({
      requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
      beginDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [20190101],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [20190101] }),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [20190701],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [20190701] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportSubscriptionsUpdated = os
  .route({
    method: 'GET',
    path: '/report/subscriptionsUpdated',
    tags: ['Report'],
    summary: 'Request report by update',
    description:
      "Retrieves a report regarding Subscriptions updated in the date interval chosen. The report will be sent by email, to the address inserted in the API's path.",
  })
  .input(
    v.object({
      requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
      beginDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [20190101],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [20190101] }),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [20190701],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [20190701] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
