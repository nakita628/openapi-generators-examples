import { os } from '@orpc/server'
import * as v from 'valibot'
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
                    'Indicates whether to register all tag keys in the current Region. Specify <code>true</code> to register all tag keys.',
                  ),
                ),
              ]),
              InstanceTagKeys: v.intersect([
                InstanceTagKeySetSchema,
                v.pipe(v.any(), v.description('The tag keys to register.')),
              ]),
            }),
          ),
          v.description(
            'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
          ),
        ),
      ),
      Action: v.literal('RegisterInstanceEventNotificationAttributes'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('RegisterInstanceEventNotificationAttributes'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
