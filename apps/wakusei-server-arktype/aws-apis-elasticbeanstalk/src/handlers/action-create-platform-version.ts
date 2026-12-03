import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigurationOptionSettingSchema,
  S3BucketSchema,
  S3KeySchema,
  TagSchema,
} from '../components'

export const getActionCreatePlatformVersion = os
  .route({
    method: 'GET',
    path: '/#Action=CreatePlatformVersion',
    description: 'Create a new version of your custom platform.',
    successDescription: 'Success',
  })
  .input(
    type({
      PlatformName: type('string'),
      PlatformVersion: type('string'),
      PlatformDefinitionBundle: type({
        'S3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The Amazon S3 bucket where the data is located.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('The Amazon S3 key where the data is located.'),
        ),
      }).describe('The bucket and key of an item stored in Amazon S3.'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'OptionSettings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationOptionSettingSchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: type("'CreatePlatformVersion'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreatePlatformVersion = os
  .route({
    method: 'POST',
    path: '/#Action=CreatePlatformVersion',
    description: 'Create a new version of your custom platform.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreatePlatformVersion'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
