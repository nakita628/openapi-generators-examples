import { os } from '@orpc/server'
import { type } from 'arktype'
import { BooleanSchema, InstanceTagKeySetSchema } from '../components'

export const getActionDeregisterInstanceEventNotificationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DeregisterInstanceEventNotificationAttributes',
    description:
      'Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region.',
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
            'Indicates whether to deregister all tag keys in the current Region. Specify <code>false</code> to deregister all tag keys.',
          ),
        ),
        'InstanceTagKeys?': type(InstanceTagKeySetSchema).and(
          type('unknown').describe('Information about the tag keys to deregister.'),
        ),
      }).describe(
        'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
      ),
      Action: type("'DeregisterInstanceEventNotificationAttributes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeregisterInstanceEventNotificationAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=DeregisterInstanceEventNotificationAttributes',
    description:
      'Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DeregisterInstanceEventNotificationAttributes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
