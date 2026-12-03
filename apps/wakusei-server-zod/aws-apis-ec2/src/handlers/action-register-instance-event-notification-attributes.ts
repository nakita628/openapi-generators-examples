import { os } from '@orpc/server'
import * as z from 'zod'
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
                    'Indicates whether to register all tag keys in the current Region. Specify <code>true</code> to register all tag keys.',
                }),
            )
            .exactOptional(),
          InstanceTagKeys: z
            .intersection(
              InstanceTagKeySetSchema,
              z.any().meta({ description: 'The tag keys to register.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
        })
        .exactOptional(),
      Action: z.literal('RegisterInstanceEventNotificationAttributes'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('RegisterInstanceEventNotificationAttributes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
