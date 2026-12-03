import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          findingTypes: v.pipe(
            v.array(FindingTypeSchema),
            v.description(
              "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
            ),
          ),
        }),
      ),
    )
    .output(CreateSampleFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFindingsStatistics: t.procedure
    .input(
      v.object({
        findingCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criterion: v.intersect([
                  CriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
            ),
          ),
        ),
        groupBy: v.pipe(
          v.picklist([
            'resourcesAffected.s3Bucket.name',
            'type',
            'classificationDetails.jobId',
            'severity.description',
          ]),
          v.description(
            '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The maximum number of items to include in each page of the response.'),
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  FindingStatisticsSortAttributeNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
                    ),
                  ),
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
              'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
            ),
          ),
        ),
      }),
    )
    .output(GetFindingStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFindingsDescribe: t.procedure
    .input(
      v.object({
        findingIds: v.pipe(
          v.array(StringSchema),
          v.description(
            'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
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
                      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
                    ),
                  ),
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
            v.description('Specifies criteria for sorting the results of a request for findings.'),
          ),
        ),
      }),
    )
    .output(GetFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingsFindingIdReveal: t.procedure
    .input(v.object({ findingId: v.string() }))
    .output(GetSensitiveDataOccurrencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingsFindingIdRevealAvailability: t.procedure
    .input(v.object({ findingId: v.string() }))
    .output(GetSensitiveDataOccurrencesAvailabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFindings: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          findingCriteria: v.pipe(
            v.partial(
              v.object({
                criterion: v.intersect([
                  CriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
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
                      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
                    ),
                  ),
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
            v.description('Specifies criteria for sorting the results of a request for findings.'),
          ),
        }),
      ),
    )
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
