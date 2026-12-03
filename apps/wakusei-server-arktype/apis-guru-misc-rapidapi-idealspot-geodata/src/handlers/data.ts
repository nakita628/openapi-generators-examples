import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDataInsights = os
  .route({
    method: 'GET',
    path: '/data/insights',
    tags: ['Insights API'],
    summary: 'Fetch Available Insights',
    description:
      'List all insights that the user has access to. This includes population, household income, crime statistics, walking traffic, vehicle traffic counts, employment, and much more,',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataInsightsInsightId = os
  .route({
    method: 'GET',
    path: '/data/insights/{insight_id:}',
    tags: ['Insights API'],
    summary: 'Fetch Insight Query Parameters',
    description:
      'Fetch request/response structure metadata for a given Insight. This provides you the periods of data available as well as any other parameters you may want to query the Insight by. Example Insights include population and market data such as: age, daytime population, avg. home value, crime indexes, foot traffic, employment, income, occupation, etc.  For the full-list see the developer documentation.',
  })
  .input(type({ 'insight_id:': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataInsightsInsightIdQuery = os
  .route({
    method: 'GET',
    path: '/data/insights/{insight_id:}/query',
    tags: ['Insights API'],
    summary: 'Query Insight at Location',
    description:
      'Execute a query for a given insight and location(s). Some Insights may require you to provide required options. ie., when querying `occupation` for White-Collar Workers, you can filter by opt=`{"data":{"category":[2469]}}`\n\nFor examples of `locations`, please see [Location API Documentation](https://idealspot.gitlab.io/developer-docs/#location)',
  })
  .input(
    type({ 'insight_id:': type('string'), version: type('string'), 'location[]': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
