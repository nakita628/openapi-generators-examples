import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        indexName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesBuckets: t.procedure
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The aggregation field.'),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The version of the query.'))),
        bucketsAggregationType: v.pipe(
          v.partial(
            v.object({
              termsAggregation: v.intersect([
                TermsAggregationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The type of bucketed aggregation performed.'),
        ),
      }),
    )
    .output(GetBucketsAggregationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesCardinality: t.procedure
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The field to aggregate.')),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
      }),
    )
    .output(GetCardinalityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesPercentiles: t.procedure
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The field to aggregate.')),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
        percents: v.optional(
          v.pipe(v.array(PercentSchema), v.description('The percentile groups returned.')),
        ),
      }),
    )
    .output(GetPercentilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesStatistics: t.procedure
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'The name of the index to search. The default value is <code>AWS_Things</code>.',
            ),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
          ),
        ),
        aggregationField: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The aggregation field name.'),
          ),
        ),
        queryVersion: v.optional(
          v.pipe(v.string(), v.description('The version of the query used to search.')),
        ),
      }),
    )
    .output(GetStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndices: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        }),
      ),
    )
    .output(ListIndicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesSearch: t.procedure
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The search index name.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
            v.description('The maximum number of results to return at one time.'),
          ),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
      }),
    )
    .output(SearchIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
