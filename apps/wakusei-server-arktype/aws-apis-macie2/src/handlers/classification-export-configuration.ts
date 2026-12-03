import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      configuration: type({
        's3Destination?': type(S3DestinationSchema).and(
          type('unknown').describe(
            'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
          ),
        ),
      }).describe(
        'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
      ),
    }),
  )
  .output(PutClassificationExportConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
