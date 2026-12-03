import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  FileFormatDescriptorSchema,
  GetSampleDataResponseSchema,
  HistoricalDataPathListSchema,
  TemplatedPathListSchema,
} from '../components'

export const postGetSampleData = os
  .route({
    method: 'POST',
    path: '/GetSampleData',
    description: 'Returns a selection of sample records from an Amazon S3 datasource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'S3SourceConfig?': type({
        'RoleArn?': type(ArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the role.'),
        ),
        'TemplatedPathList?': type(TemplatedPathListSchema).and(
          type('unknown').describe('An array of strings containing the list of templated paths.'),
        ),
        'HistoricalDataPathList?': type(HistoricalDataPathListSchema).and(
          type('unknown').describe(
            'An array of strings containing the historical set of data paths.',
          ),
        ),
        'FileFormatDescriptor?': FileFormatDescriptorSchema,
      }).describe('Contains information about the source configuration in Amazon S3.'),
    }),
  )
  .output(GetSampleDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
