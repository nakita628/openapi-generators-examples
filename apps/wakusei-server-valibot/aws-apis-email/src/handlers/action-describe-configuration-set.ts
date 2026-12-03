import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConfigurationSetAttributeSchema } from '../components'

export const getActionDescribeConfigurationSet = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeConfigurationSet',
    description:
      '<p>Returns the details of the specified configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.string(),
      ConfigurationSetAttributeNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ConfigurationSetAttributeSchema),
        ),
      ),
      Action: v.literal('DescribeConfigurationSet'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeConfigurationSet = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeConfigurationSet',
    description:
      '<p>Returns the details of the specified configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DescribeConfigurationSet'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
