import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'BucketName?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'S3KeyPrefix?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'LogDestinationType?': type("'s3' | 'cloudwatch'"),
      'LogExports?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: type("'EnableLogging'"),
      Version: type("'2012-12-01'"),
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
  .input(type({ Action: type("'EnableLogging'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
