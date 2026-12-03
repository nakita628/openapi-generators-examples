import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      EnvironmentId: z.string().exactOptional(),
      AttributeNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EnvironmentHealthAttributeSchema),
        )
        .exactOptional(),
      Action: z.literal('DescribeEnvironmentHealth'),
      Version: z.literal('2010-12-01'),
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
    z.object({ Action: z.literal('DescribeEnvironmentHealth'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
