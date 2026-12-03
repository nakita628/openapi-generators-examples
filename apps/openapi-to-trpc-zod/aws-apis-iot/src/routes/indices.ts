import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const indicesRouter = t.router({
  getIndicesIndexName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesBuckets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesCardinality: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesPercentiles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesStatistics: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndices: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
      }),
    )
    .output(ListIndicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesSearch: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
