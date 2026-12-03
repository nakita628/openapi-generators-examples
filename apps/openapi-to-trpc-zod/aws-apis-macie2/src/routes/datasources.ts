import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        criteria: z
          .record(z.string(), BucketCriteriaAdditionalPropertiesSchema)
          .meta({
            description:
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            attributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
                  }),
              )
              .exactOptional(),
            orderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies criteria for sorting the results of a query for information about S3 buckets.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeBucketsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesS3Statistics: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({ description: 'The unique identifier for the Amazon Web Services account.' })
          .exactOptional(),
      }),
    )
    .output(GetBucketStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesSearchResources: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        bucketCriteria: z
          .object({
            excludes: z
              .intersection(
                SearchResourcesCriteriaBlockSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The property- and tag-based conditions that determine which buckets to exclude from the results.',
                  }),
              )
              .exactOptional(),
            includes: z
              .intersection(
                SearchResourcesCriteriaBlockSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The property- and tag-based conditions that determine which buckets to include in the results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            attributeName: z
              .intersection(
                SearchResourcesSortAttributeNameSchema,
                z.any().meta({ description: 'The property to sort the results by.' }),
              )
              .exactOptional(),
            orderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
