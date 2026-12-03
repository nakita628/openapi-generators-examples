import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              fromDate: v.intersect([
                ISO8601DatetimeStringSchema,
                v.pipe(v.any(), v.description('Request to describe Job log filters by date.')),
              ]),
              jobIDs: v.intersect([
                DescribeJobsRequestFiltersJobIDsSchema,
                v.pipe(v.any(), v.description('Request to describe Job log filters by job ID.')),
              ]),
              toDate: v.intersect([
                ISO8601DatetimeStringSchema,
                v.pipe(v.any(), v.description('Request to describe job log items by last date.')),
              ]),
            }),
          ),
          v.description('Request to describe Job log filters.'),
        ),
      ),
    }),
  )
  .output(DescribeJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
