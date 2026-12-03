import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeJobsRequestFiltersJobIDsSchema,
  DescribeJobsResponseSchema,
  ISO8601DatetimeStringSchema,
} from '../components'

export const postDescribeJobs = os
  .route({
    method: 'POST',
    path: '/DescribeJobs',
    description:
      'Returns a list of Jobs. Use the JobsID and fromDate and toData filters to limit which jobs are returned. The response is sorted by creationDataTime - latest date first. Jobs are normally created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type({
        'fromDate?': type(ISO8601DatetimeStringSchema).and(
          type('unknown').describe('Request to describe Job log filters by date.'),
        ),
        'jobIDs?': type(DescribeJobsRequestFiltersJobIDsSchema).and(
          type('unknown').describe('Request to describe Job log filters by job ID.'),
        ),
        'toDate?': type(ISO8601DatetimeStringSchema).and(
          type('unknown').describe('Request to describe job log items by last date.'),
        ),
      }).describe('Request to describe Job log filters.'),
    }),
  )
  .output(DescribeJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
