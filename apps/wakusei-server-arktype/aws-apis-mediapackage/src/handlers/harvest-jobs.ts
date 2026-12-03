import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateHarvestJobResponseSchema,
  DescribeHarvestJobResponseSchema,
  ListHarvestJobsResponseSchema,
  StringSchema,
} from '../components'

export const getHarvestJobs = os
  .route({
    method: 'GET',
    path: '/harvest_jobs',
    description: 'Returns a collection of HarvestJob records.',
    successDescription: 'Success',
  })
  .input(
    type({
      'includeChannelId?': type('string'),
      'includeStatus?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListHarvestJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHarvestJobs = os
  .route({
    method: 'POST',
    path: '/harvest_jobs',
    description: 'Creates a new HarvestJob record.',
    successDescription: 'Success',
  })
  .input(
    type({
      endTime: type('string').describe('The end of the time-window which will be harvested\n'),
      id: type('string').describe(
        'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
      ),
      originEndpointId: type('string').describe(
        'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
      ),
      s3Destination: type({
        'BucketName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of an S3 bucket within which harvested content will be exported\n',
          ),
        ),
        'ManifestKey?': type(StringSchema).and(
          type('unknown').describe(
            'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
          ),
        ),
        'RoleArn?': type(StringSchema).and(
          type('unknown').describe('The IAM role used to write to the specified S3 bucket\n'),
        ),
      }).describe(
        'Configuration parameters for where in an S3 bucket to place the harvested content\n',
      ),
      startTime: type('string').describe('The start of the time-window which will be harvested\n'),
    }),
  )
  .output(CreateHarvestJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHarvestJobsId = os
  .route({
    method: 'GET',
    path: '/harvest_jobs/{id}',
    description: 'Gets details about an existing HarvestJob.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(DescribeHarvestJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
