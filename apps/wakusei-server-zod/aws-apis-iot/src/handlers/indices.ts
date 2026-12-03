import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeIndexResponseSchema,
  GetBucketsAggregationResponseSchema,
  GetCardinalityResponseSchema,
  GetPercentilesResponseSchema,
  GetStatisticsResponseSchema,
  ListIndicesResponseSchema,
  PercentSchema,
  SearchIndexResponseSchema,
  TermsAggregationSchema,
} from '../components'

export const getIndicesIndexName = os
  .route({
    method: 'GET',
    path: '/indices/{indexName}',
    description:
      '<p>Describes a search index.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeIndex</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
    }),
  )
  .output(DescribeIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndicesBuckets = os
  .route({
    method: 'POST',
    path: '/indices/buckets',
    description:
      '<p>Aggregates on indexed data with search queries pertaining to particular fields. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetBucketsAggregation</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the index to search.' })
        .exactOptional(),
      queryString: z.string().min(1).meta({ description: 'The search query string.' }),
      aggregationField: z.string().min(1).meta({ description: 'The aggregation field.' }),
      queryVersion: z.string().meta({ description: 'The version of the query.' }).exactOptional(),
      bucketsAggregationType: z
        .object({
          termsAggregation: z
            .intersection(
              TermsAggregationSchema,
              z
                .any()
                .meta({
                  description:
                    'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The type of bucketed aggregation performed.' }),
    }),
  )
  .output(GetBucketsAggregationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndicesCardinality = os
  .route({
    method: 'POST',
    path: '/indices/cardinality',
    description:
      '<p>Returns the approximate count of unique values that match the query.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetCardinality</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the index to search.' })
        .exactOptional(),
      queryString: z.string().min(1).meta({ description: 'The search query string.' }),
      aggregationField: z
        .string()
        .min(1)
        .meta({ description: 'The field to aggregate.' })
        .exactOptional(),
      queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
    }),
  )
  .output(GetCardinalityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndicesPercentiles = os
  .route({
    method: 'POST',
    path: '/indices/percentiles',
    description:
      '<p>Groups the aggregated values that match the query into percentile groupings. The default percentile groupings are: 1,5,25,50,75,95,99, although you can specify your own when you call <code>GetPercentiles</code>. This function returns a value for each percentile group specified (or the default percentile groupings). The percentile group "1" contains the aggregated field value that occurs in approximately one percent of the values that match the query. The percentile group "5" contains the aggregated field value that occurs in approximately five percent of the values that match the query, and so on. The result is an approximation, the more values that match the query, the more accurate the percentile values.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetPercentiles</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the index to search.' })
        .exactOptional(),
      queryString: z.string().min(1).meta({ description: 'The search query string.' }),
      aggregationField: z
        .string()
        .min(1)
        .meta({ description: 'The field to aggregate.' })
        .exactOptional(),
      queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
      percents: z
        .array(PercentSchema)
        .meta({ description: 'The percentile groups returned.' })
        .exactOptional(),
    }),
  )
  .output(GetPercentilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndicesStatistics = os
  .route({
    method: 'POST',
    path: '/indices/statistics',
    description:
      '<p>Returns the count, average, sum, minimum, maximum, sum of squares, variance, and standard deviation for the specified aggregated field. If the aggregation field is of type <code>String</code>, only the count statistic is returned.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetStatistics</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({
          description:
            'The name of the index to search. The default value is <code>AWS_Things</code>.',
        })
        .exactOptional(),
      queryString: z
        .string()
        .min(1)
        .meta({
          description:
            'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
        }),
      aggregationField: z
        .string()
        .min(1)
        .meta({ description: 'The aggregation field name.' })
        .exactOptional(),
      queryVersion: z
        .string()
        .meta({ description: 'The version of the query used to search.' })
        .exactOptional(),
    }),
  )
  .output(GetStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndices = os
  .route({
    method: 'GET',
    path: '/indices',
    description:
      '<p>Lists the search indices.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListIndices</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
    }),
  )
  .output(ListIndicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndicesSearch = os
  .route({
    method: 'POST',
    path: '/indices/search',
    description:
      '<p>The query search index.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SearchIndex</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The search index name.' })
        .exactOptional(),
      queryString: z
        .string()
        .min(1)
        .meta({
          description:
            'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
        }),
      nextToken: z
        .string()
        .meta({
          description:
            'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(500)
        .meta({ description: 'The maximum number of results to return at one time.' })
        .exactOptional(),
      queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
    }),
  )
  .output(SearchIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
