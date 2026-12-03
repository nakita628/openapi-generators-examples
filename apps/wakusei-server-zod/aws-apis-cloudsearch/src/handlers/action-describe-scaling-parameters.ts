import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeScalingParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScalingParameters',
    description:
      'Gets the scaling parameters configured for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/[a-z][a-z0-9\-]+/)
        .min(3)
        .max(28)
        .meta({
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      Action: z.literal('DescribeScalingParameters'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeScalingParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeScalingParameters',
    description:
      'Gets the scaling parameters configured for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeScalingParameters'), Version: z.literal('2013-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
