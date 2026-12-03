import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      BucketName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      S3KeyPrefix: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      LogDestinationType: v.optional(v.picklist(['s3', 'cloudwatch'])),
      LogExports: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      Action: v.literal('EnableLogging'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('EnableLogging'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
