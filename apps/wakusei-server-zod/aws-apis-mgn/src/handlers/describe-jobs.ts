import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .object({
          fromDate: z
            .intersection(
              ISO8601DatetimeStringSchema,
              z.any().meta({ description: 'Request to describe Job log filters by date.' }),
            )
            .exactOptional(),
          jobIDs: z
            .intersection(
              DescribeJobsRequestFiltersJobIDsSchema,
              z.any().meta({ description: 'Request to describe Job log filters by job ID.' }),
            )
            .exactOptional(),
          toDate: z
            .intersection(
              ISO8601DatetimeStringSchema,
              z.any().meta({ description: 'Request to describe job log items by last date.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Request to describe Job log filters.' })
        .exactOptional(),
    }),
  )
  .output(DescribeJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
