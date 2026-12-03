import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'findingTypes?': type(FindingTypeSchema)
        .array()
        .describe(
          "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
        ),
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
    type({
      'findingCriteria?': type({
        'criterion?': type(CriterionSchema).and(
          type('unknown').describe(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
      groupBy: type(
        "'resourcesAffected.s3Bucket.name' | 'type' | 'classificationDetails.jobId' | 'severity.description'",
      ).describe(
        '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
      ),
      'size?': type('number.integer').describe(
        'The maximum number of items to include in each page of the response.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(FindingStatisticsSortAttributeNameSchema).and(
          type('unknown').describe(
            'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
          ),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
      ),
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
    type({
      findingIds: type(StringSchema)
        .array()
        .describe(
          'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
        ),
      'sortCriteria?': type({
        'attributeName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
          ),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe('Specifies criteria for sorting the results of a request for findings.'),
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
  .input(type({ findingId: type('string') }))
  .output(GetSensitiveDataOccurrencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFindingsFindingIdRevealAvailability = os
  .route({
    method: 'GET',
    path: '/findings/{findingId}/reveal/availability',
    description: 'Checks whether occurrences of sensitive data can be retrieved for a finding.',
    successDescription: 'Success',
  })
  .input(type({ findingId: type('string') }))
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'findingCriteria?': type({
        'criterion?': type(CriterionSchema).and(
          type('unknown').describe(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
          ),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe('Specifies criteria for sorting the results of a request for findings.'),
    }),
  )
  .output(ListFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
