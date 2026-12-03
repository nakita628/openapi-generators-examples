import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(v.object({ 'insight_id:': v.string() })),
  getDataInsightsInsightIdQuery: oc
    .route({
      method: 'GET',
      path: '/data/insights/{insight_id:}/query',
      tags: ['Insights API'],
      summary: 'Query Insight at Location',
      description:
        'Execute a query for a given insight and location(s). Some Insights may require you to provide required options. ie., when querying `occupation` for White-Collar Workers, you can filter by opt=`{"data":{"category":[2469]}}`\n\nFor examples of `locations`, please see [Location API Documentation](https://idealspot.gitlab.io/developer-docs/#location)',
    })
    .input(v.object({ 'insight_id:': v.string(), version: v.string(), 'location[]': v.string() })),
  getGeometriesGeometry: oc
    .route({
      method: 'GET',
      path: '/geometries/geometry',
      tags: ['Geometries API'],
      summary: 'Fetch Geometries',
      description: 'Fetch location GeoJSON',
    })
    .input(v.object({ 'location[]': v.string() })),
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
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        segment_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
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
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
}
