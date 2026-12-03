import { os } from '@orpc/server'
import { type } from 'arktype'
import { EnvironmentHealthAttributeSchema } from '../components'

export const getActionDescribeEnvironmentHealth = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentHealth',
    description:
      'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'EnvironmentId?': type('string'),
      'AttributeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EnvironmentHealthAttributeSchema).array(),
      ),
      Action: type("'DescribeEnvironmentHealth'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEnvironmentHealth = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEnvironmentHealth',
    description:
      'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeEnvironmentHealth'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
