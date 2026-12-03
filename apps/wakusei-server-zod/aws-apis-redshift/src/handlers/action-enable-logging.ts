import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionEnableLogging = os
  .route({
    method: 'GET',
    path: '/#Action=EnableLogging',
    description:
      'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      BucketName: z.string().max(2147483647).exactOptional(),
      S3KeyPrefix: z.string().max(2147483647).exactOptional(),
      LogDestinationType: z.enum(['s3', 'cloudwatch']).exactOptional(),
      LogExports: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      Action: z.literal('EnableLogging'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableLogging = os
  .route({
    method: 'POST',
    path: '/#Action=EnableLogging',
    description:
      'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('EnableLogging'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
