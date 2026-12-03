import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetClassificationExportConfigurationResponseSchema,
  PutClassificationExportConfigurationResponseSchema,
  S3DestinationSchema,
} from '../components'

export const getClassificationExportConfiguration = os
  .route({
    method: 'GET',
    path: '/classification-export-configuration',
    description: 'Retrieves the configuration settings for storing data classification results.',
    successDescription: 'Success',
  })
  .output(GetClassificationExportConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClassificationExportConfiguration = os
  .route({
    method: 'PUT',
    path: '/classification-export-configuration',
    description:
      'Creates or updates the configuration settings for storing data classification results.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      configuration: z
        .object({
          s3Destination: z
            .intersection(
              S3DestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
        }),
    }),
  )
  .output(PutClassificationExportConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
