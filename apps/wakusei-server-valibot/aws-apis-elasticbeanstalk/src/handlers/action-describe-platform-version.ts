import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribePlatformVersion = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePlatformVersion',
    description:
      '<p>Describes a platform version. Provides full details. Compare to <a>ListPlatformVersions</a>, which provides summary information about a list of platform versions.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PlatformArn: v.optional(v.string()),
      Action: v.literal('DescribePlatformVersion'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePlatformVersion = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePlatformVersion',
    description:
      '<p>Describes a platform version. Provides full details. Compare to <a>ListPlatformVersions</a>, which provides summary information about a list of platform versions.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DescribePlatformVersion'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
