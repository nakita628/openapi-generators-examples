import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'criteria?': type({ '[string]': BucketCriteriaAdditionalPropertiesSchema }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
          ),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a query for information about S3 buckets.',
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
    type({
      'accountId?': type('string').describe(
        'The unique identifier for the Amazon Web Services account.',
      ),
    }),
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'bucketCriteria?': type({
        'excludes?': type(SearchResourcesCriteriaBlockSchema).and(
          type('unknown').describe(
            'The property- and tag-based conditions that determine which buckets to exclude from the results.',
          ),
        ),
        'includes?': type(SearchResourcesCriteriaBlockSchema).and(
          type('unknown').describe(
            'The property- and tag-based conditions that determine which buckets to include in the results.',
          ),
        ),
      }).describe(
        'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(SearchResourcesSortAttributeNameSchema).and(
          type('unknown').describe('The property to sort the results by.'),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
      ),
    }),
  )
  .output(SearchResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
