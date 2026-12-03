import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchFilterSchema } from '../components'

export const getActionListPlatformBranches = os
  .route({
    method: 'GET',
    path: '/#Action=ListPlatformBranches',
    description:
      '<p>Lists the platform branches available for your account in an AWS Region. Provides summary information about each platform branch.</p> <p>For definitions of platform branch and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SearchFilterSchema).array(),
      ),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'NextToken?': type('string'),
      Action: type("'ListPlatformBranches'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListPlatformBranches = os
  .route({
    method: 'POST',
    path: '/#Action=ListPlatformBranches',
    description:
      '<p>Lists the platform branches available for your account in an AWS Region. Provides summary information about each platform branch.</p> <p>For definitions of platform branch and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListPlatformBranches'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
