import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      S3SourceConfig: z
        .object({
          RoleArn: z
            .intersection(
              ArnSchema,
              z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
            )
            .exactOptional(),
          TemplatedPathList: z
            .intersection(
              TemplatedPathListSchema,
              z
                .any()
                .meta({
                  description: 'An array of strings containing the list of templated paths.',
                }),
            )
            .exactOptional(),
          HistoricalDataPathList: z
            .intersection(
              HistoricalDataPathListSchema,
              z
                .any()
                .meta({
                  description: 'An array of strings containing the historical set of data paths.',
                }),
            )
            .exactOptional(),
          FileFormatDescriptor: FileFormatDescriptorSchema.exactOptional(),
        })
        .meta({ description: 'Contains information about the source configuration in Amazon S3.' })
        .exactOptional(),
    }),
  )
  .output(GetSampleDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
