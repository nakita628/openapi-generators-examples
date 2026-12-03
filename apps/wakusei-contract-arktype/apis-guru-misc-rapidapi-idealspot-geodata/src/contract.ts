import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getDataInsights: oc.route({
    method: 'GET',
    path: '/data/insights',
    tags: ['Insights API'],
    summary: 'Fetch Available Insights',
    description:
      'List all insights that the user has access to. This includes population, household income, crime statistics, walking traffic, vehicle traffic counts, employment, and much more,',
  }),
  getDataInsightsInsightId: oc
    .route({
      method: 'GET',
      path: '/data/insights/{insight_id:}',
      tags: ['Insights API'],
      summary: 'Fetch Insight Query Parameters',
      description:
        'Fetch request/response structure metadata for a given Insight. This provides you the periods of data available as well as any other parameters you may want to query the Insight by. Example Insights include population and market data such as: age, daytime population, avg. home value, crime indexes, foot traffic, employment, income, occupation, etc.  For the full-list see the developer documentation.',
    })
    .input(type({ 'insight_id:': type('string') })),
  getDataInsightsInsightIdQuery: oc
    .route({
      method: 'GET',
      path: '/data/insights/{insight_id:}/query',
      tags: ['Insights API'],
      summary: 'Query Insight at Location',
      description:
        'Execute a query for a given insight and location(s). Some Insights may require you to provide required options. ie., when querying `occupation` for White-Collar Workers, you can filter by opt=`{"data":{"category":[2469]}}`\n\nFor examples of `locations`, please see [Location API Documentation](https://idealspot.gitlab.io/developer-docs/#location)',
    })
    .input(
      type({
        'insight_id:': type('string'),
        version: type('string'),
        'location[]': type('string'),
      }),
    ),
  getGeometriesGeometry: oc
    .route({
      method: 'GET',
      path: '/geometries/geometry',
      tags: ['Geometries API'],
      summary: 'Fetch Geometries',
      description: 'Fetch location GeoJSON',
    })
    .input(type({ 'location[]': type('string') })),
  getGeometriesRegionsIntersectingLatitudeLongitude: oc
    .route({
      method: 'GET',
      path: '/geometries/regions/intersecting/{latitude}/{longitude}',
      tags: ['Geometries API'],
      summary: 'Fetch Administrative Regions using Lat/Lng',
      description:
        'For given latitude and longitude, find intersecting administrative regions. Region polygons are simplified for web mapping.',
    })
    .input(
      type({
        latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getTrafficCountsSegmentId: oc
    .route({
      method: 'GET',
      path: '/traffic/counts/{segment_id}',
      tags: ['Traffic Count API'],
      summary: 'Vehicle Traffic Counts for Road Segment',
      description: 'Time of day, day of week, and side of street vehicle traffic counts.',
    })
    .input(
      type({
        segment_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getTrafficRoadsNearestLatitudeLongitude: oc
    .route({
      method: 'GET',
      path: '/traffic/roads/nearest/{latitude}/{longitude}',
      tags: ['Traffic Count API'],
      summary: 'Fetch Nearest Road Segments',
      description: 'For given latitude and longitude, find `n` nearest road segments',
    })
    .input(
      type({
        latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        n: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
}
