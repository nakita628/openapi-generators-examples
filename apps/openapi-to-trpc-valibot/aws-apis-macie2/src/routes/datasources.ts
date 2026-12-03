import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const datasourcesRouter = t.router({
  postDatasourcesS3: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          criteria: v.pipe(
            v.record(v.string(), BucketCriteriaAdditionalPropertiesSchema),
            v.description(
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
            ),
          ),
          sortCriteria: v.pipe(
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
        }),
      ),
    )
    .output(DescribeBucketsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesS3Statistics: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesSearchResources: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          bucketCriteria: v.pipe(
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
          sortCriteria: v.pipe(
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
        }),
      ),
    )
    .output(SearchResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
