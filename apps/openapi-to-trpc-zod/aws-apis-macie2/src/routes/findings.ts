import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateSampleFindingsResponseSchema,
  CriterionSchema,
  FindingStatisticsSortAttributeNameSchema,
  FindingTypeSchema,
  GetFindingStatisticsResponseSchema,
  GetFindingsResponseSchema,
  GetSensitiveDataOccurrencesAvailabilityResponseSchema,
  GetSensitiveDataOccurrencesResponseSchema,
  ListFindingsResponseSchema,
  OrderBySchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const findingsRouter = t.router({
  postFindingsSample: t.procedure
    .input(
      z.object({
        findingTypes: z
          .array(FindingTypeSchema)
          .meta({
            description:
              "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateSampleFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFindingsStatistics: t.procedure
    .input(
      z.object({
        findingCriteria: z
          .object({
            criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
          })
          .exactOptional(),
        groupBy: z
          .enum([
            'resourcesAffected.s3Bucket.name',
            'type',
            'classificationDetails.jobId',
            'severity.description',
          ])
          .meta({
            description:
              '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
          }),
        size: z
          .int()
          .meta({
            description: 'The maximum number of items to include in each page of the response.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            attributeName: z
              .intersection(
                FindingStatisticsSortAttributeNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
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
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
          })
          .exactOptional(),
      }),
    )
    .output(GetFindingStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFindingsDescribe: t.procedure
    .input(
      z.object({
        findingIds: z
          .array(StringSchema)
          .meta({
            description:
              'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
          }),
        sortCriteria: z
          .object({
            attributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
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
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies criteria for sorting the results of a request for findings.',
          })
          .exactOptional(),
      }),
    )
    .output(GetFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingsFindingIdReveal: t.procedure
    .input(z.object({ findingId: z.string() }))
    .output(GetSensitiveDataOccurrencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingsFindingIdRevealAvailability: t.procedure
    .input(z.object({ findingId: z.string() }))
    .output(GetSensitiveDataOccurrencesAvailabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFindings: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        findingCriteria: z
          .object({
            criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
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
                      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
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
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies criteria for sorting the results of a request for findings.',
          })
          .exactOptional(),
      }),
    )
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
