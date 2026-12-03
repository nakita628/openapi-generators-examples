import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BucketCriteriaAdditionalPropertiesSchema,
  DescribeBucketsResponseSchema,
  GetBucketStatisticsResponseSchema,
  OrderBySchema,
  SearchResourcesCriteriaBlockSchema,
  SearchResourcesResponseSchema,
  SearchResourcesSortAttributeNameSchema,
  StringSchema,
} from '../components'

export const postDatasourcesS3 = os
  .route({
    method: 'POST',
    path: '/datasources/s3',
    description:
      'Retrieves (queries) statistical data and other information about one or more S3 buckets that Amazon Macie monitors and analyzes for an account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      criteria: v.optional(
        v.pipe(
          v.record(v.string(), BucketCriteriaAdditionalPropertiesSchema),
          v.description(
            'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
          ),
        ),
      ),
      sortCriteria: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attributeName: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
                  ),
                ),
              ]),
              orderBy: v.intersect([
                OrderBySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies criteria for sorting the results of a query for information about S3 buckets.',
          ),
        ),
      ),
    }),
  )
  .output(DescribeBucketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasourcesS3Statistics = os
  .route({
    method: 'POST',
    path: '/datasources/s3/statistics',
    description:
      'Retrieves (queries) aggregated statistical data about all the S3 buckets that Amazon Macie monitors and analyzes for an account.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('The unique identifier for the Amazon Web Services account.'),
        ),
      }),
    ),
  )
  .output(GetBucketStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasourcesSearchResources = os
  .route({
    method: 'POST',
    path: '/datasources/search-resources',
    description:
      'Retrieves (queries) statistical data and other information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      bucketCriteria: v.optional(
        v.pipe(
          v.partial(
            v.object({
              excludes: v.intersect([
                SearchResourcesCriteriaBlockSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The property- and tag-based conditions that determine which buckets to exclude from the results.',
                  ),
                ),
              ]),
              includes: v.intersect([
                SearchResourcesCriteriaBlockSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The property- and tag-based conditions that determine which buckets to include in the results.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
          ),
        ),
      ),
      sortCriteria: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attributeName: v.intersect([
                SearchResourcesSortAttributeNameSchema,
                v.pipe(v.any(), v.description('The property to sort the results by.')),
              ]),
              orderBy: v.intersect([
                OrderBySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
          ),
        ),
      ),
    }),
  )
  .output(SearchResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
