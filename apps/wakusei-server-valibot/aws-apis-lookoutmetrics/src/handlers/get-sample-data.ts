import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        S3SourceConfig: v.pipe(
          v.partial(
            v.object({
              RoleArn: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
              ]),
              TemplatedPathList: v.intersect([
                TemplatedPathListSchema,
                v.pipe(
                  v.any(),
                  v.description('An array of strings containing the list of templated paths.'),
                ),
              ]),
              HistoricalDataPathList: v.intersect([
                HistoricalDataPathListSchema,
                v.pipe(
                  v.any(),
                  v.description('An array of strings containing the historical set of data paths.'),
                ),
              ]),
              FileFormatDescriptor: FileFormatDescriptorSchema,
            }),
          ),
          v.description('Contains information about the source configuration in Amazon S3.'),
        ),
      }),
    ),
  )
  .output(GetSampleDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
