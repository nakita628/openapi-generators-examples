import { os } from '@orpc/server'
import { type } from 'arktype'
import { BooleanSchema, InstanceTagKeySetSchema } from '../components'

export const getActionRegisterInstanceEventNotificationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=RegisterInstanceEventNotificationAttributes',
    description:
      '<p>Registers a set of tag keys to include in scheduled event notifications for your resources. </p> <p>To remove tags, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeregisterInstanceEventNotificationAttributes.html">DeregisterInstanceEventNotificationAttributes</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'InstanceTagAttribute?': type({
        'IncludeAllTagsOfInstance?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether to register all tag keys in the current Region. Specify <code>true</code> to register all tag keys.',
          ),
        ),
        'InstanceTagKeys?': type(InstanceTagKeySetSchema).and(
          type('unknown').describe('The tag keys to register.'),
        ),
      }).describe(
        'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
      ),
      Action: type("'RegisterInstanceEventNotificationAttributes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRegisterInstanceEventNotificationAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=RegisterInstanceEventNotificationAttributes',
    description:
      '<p>Registers a set of tag keys to include in scheduled event notifications for your resources. </p> <p>To remove tags, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeregisterInstanceEventNotificationAttributes.html">DeregisterInstanceEventNotificationAttributes</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'RegisterInstanceEventNotificationAttributes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
