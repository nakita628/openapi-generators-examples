import { os } from '@orpc/server'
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

export const postFindingsSample = os
  .route({
    method: 'POST',
    path: '/findings/sample',
    description: 'Creates sample findings.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFindingsStatistics = os
  .route({
    method: 'POST',
    path: '/findings/statistics',
    description: ' <p>Retrieves (queries) aggregated statistical data about findings.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFindingsDescribe = os
  .route({
    method: 'POST',
    path: '/findings/describe',
    description: 'Retrieves the details of one or more findings.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFindingsFindingIdReveal = os
  .route({
    method: 'GET',
    path: '/findings/{findingId}/reveal',
    description: 'Retrieves occurrences of sensitive data reported by a finding.',
    successDescription: 'Success',
  })
  .input(z.object({ findingId: z.string() }))
  .output(GetSensitiveDataOccurrencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFindingsFindingIdRevealAvailability = os
  .route({
    method: 'GET',
    path: '/findings/{findingId}/reveal/availability',
    description: 'Checks whether occurrences of sensitive data can be retrieved for a finding.',
    successDescription: 'Success',
  })
  .input(z.object({ findingId: z.string() }))
  .output(GetSensitiveDataOccurrencesAvailabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFindings = os
  .route({
    method: 'POST',
    path: '/findings',
    description: 'Retrieves a subset of information about one or more findings.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
