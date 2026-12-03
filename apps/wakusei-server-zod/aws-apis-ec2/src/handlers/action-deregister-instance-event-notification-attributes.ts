import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InstanceTagAttribute: z
        .object({
          IncludeAllTagsOfInstance: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether to deregister all tag keys in the current Region. Specify <code>false</code> to deregister all tag keys.',
                }),
            )
            .exactOptional(),
          InstanceTagKeys: z
            .intersection(
              InstanceTagKeySetSchema,
              z.any().meta({ description: 'Information about the tag keys to deregister.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
        })
        .exactOptional(),
      Action: z.literal('DeregisterInstanceEventNotificationAttributes'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DeregisterInstanceEventNotificationAttributes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
