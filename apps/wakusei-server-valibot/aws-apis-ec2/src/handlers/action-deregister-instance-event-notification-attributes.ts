import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InstanceTagAttribute: v.optional(
        v.pipe(
          v.partial(
            v.object({
              IncludeAllTagsOfInstance: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether to deregister all tag keys in the current Region. Specify <code>false</code> to deregister all tag keys.',
                  ),
                ),
              ]),
              InstanceTagKeys: v.intersect([
                InstanceTagKeySetSchema,
                v.pipe(v.any(), v.description('Information about the tag keys to deregister.')),
              ]),
            }),
          ),
          v.description(
            'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
          ),
        ),
      ),
      Action: v.literal('DeregisterInstanceEventNotificationAttributes'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DeregisterInstanceEventNotificationAttributes'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
