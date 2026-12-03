import { os } from '@orpc/server'
import { type } from 'arktype'
import { JobFeedResponseSchema } from '../components'

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    tags: ['Job Feed'],
    summary: 'Job Feed',
    description:
      'The job feed endpoint returns an array of job records that satisfy the supplied criteria.',
    successDescription: 'A set of job records.',
  })
  .input(
    type({
      'city?': type("'Victoria' | 'Vancouver'").describe(
        'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
      ),
      'jobTypes?': type('unknown').describe(
        'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
      ),
      'lastRequestDate?': type("'2018-08-29T00:00:00.000Z'").describe(
        'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
      ),
      'majorProjects?': type('boolean').describe(
        'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
      ),
      'region?': type('1 | 2').describe(
        'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
      ),
    }),
  )
  .output(JobFeedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
