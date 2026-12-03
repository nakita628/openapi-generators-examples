import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      EnvironmentId: v.optional(v.string()),
      AttributeNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EnvironmentHealthAttributeSchema),
        ),
      ),
      Action: v.literal('DescribeEnvironmentHealth'),
      Version: v.literal('2010-12-01'),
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
  .input(
    v.object({ Action: v.literal('DescribeEnvironmentHealth'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
