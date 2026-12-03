import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AppInstanceStreamingConfigurationSchema,
  ChannelRetentionSettingsSchema,
  CreateAppInstanceAdminResponseSchema,
  CreateAppInstanceResponseSchema,
  DescribeAppInstanceAdminResponseSchema,
  DescribeAppInstanceResponseSchema,
  GetAppInstanceRetentionSettingsResponseSchema,
  GetAppInstanceStreamingConfigurationsResponseSchema,
  ListAppInstanceAdminsResponseSchema,
  ListAppInstancesResponseSchema,
  PutAppInstanceRetentionSettingsResponseSchema,
  PutAppInstanceStreamingConfigurationsResponseSchema,
  TagSchema,
  UpdateAppInstanceResponseSchema,
} from '../components'

export const getAppInstances = os
  .route({
    method: 'GET',
    path: '/app-instances',
    description:
      'Lists all Amazon Chime <code>AppInstance</code>s created under a single AWS account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      'next-token': v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListAppInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppInstances = os
  .route({
    method: 'POST',
    path: '/app-instances',
    description:
      'Creates an Amazon Chime SDK messaging <code>AppInstance</code> under an AWS account. Only SDK messaging customers use this API. <code>CreateAppInstance</code> supports idempotency behavior as described in the AWS API Standard.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      Name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('The name of the <code>AppInstance</code>.'),
      ),
      Metadata: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description(
            'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
          ),
        ),
      ),
      ClientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
        v.description('The <code>ClientRequestToken</code> of the <code>AppInstance</code>.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('Tags assigned to the <code>AppInstance</code>.'),
        ),
      ),
    }),
  )
  .output(CreateAppInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppInstancesAppInstanceArnAdmins = os
  .route({
    method: 'GET',
    path: '/app-instances/{appInstanceArn}/admins',
    description: 'Returns a list of the administrators in the <code>AppInstance</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      'next-token': v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListAppInstanceAdminsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppInstancesAppInstanceArnAdmins = os
  .route({
    method: 'POST',
    path: '/app-instances/{appInstanceArn}/admins',
    description:
      '<p>Promotes an <code>AppInstanceUser</code> to an <code>AppInstanceAdmin</code>. The promoted user can perform the following actions. </p> <ul> <li> <p> <code>ChannelModerator</code> actions across all channels in the <code>AppInstance</code>.</p> </li> <li> <p> <code>DeleteChannelMessage</code> actions.</p> </li> </ul> <p>Only an <code>AppInstanceUser</code> can be promoted to an <code>AppInstanceAdmin</code> role.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
      AppInstanceAdminArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        v.description('The ARN of the administrator of the current <code>AppInstance</code>.'),
      ),
    }),
  )
  .output(CreateAppInstanceAdminResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppInstancesAppInstanceArn = os
  .route({
    method: 'GET',
    path: '/app-instances/{appInstanceArn}',
    description: 'Returns the full details of an <code>AppInstance</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
    }),
  )
  .output(DescribeAppInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppInstancesAppInstanceArn = os
  .route({
    method: 'PUT',
    path: '/app-instances/{appInstanceArn}',
    description: 'Updates <code>AppInstance</code> metadata.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
      Name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('The name that you want to change.'),
      ),
      Metadata: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description('The metadata that you want to change.'),
        ),
      ),
    }),
  )
  .output(UpdateAppInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppInstancesAppInstanceArn = os
  .route({
    method: 'DELETE',
    path: '/app-instances/{appInstanceArn}',
    description: 'Deletes an <code>AppInstance</code> and all associated data asynchronously.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppInstancesAppInstanceArnAdminsAppInstanceAdminArn = os
  .route({
    method: 'GET',
    path: '/app-instances/{appInstanceArn}/admins/{appInstanceAdminArn}',
    description: 'Returns the full details of an <code>AppInstanceAdmin</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceAdminArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
    }),
  )
  .output(DescribeAppInstanceAdminResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn = os
  .route({
    method: 'DELETE',
    path: '/app-instances/{appInstanceArn}/admins/{appInstanceAdminArn}',
    description:
      'Demotes an <code>AppInstanceAdmin</code> to an <code>AppInstanceUser</code>. This action does not delete the user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceAdminArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppInstancesAppInstanceArnStreamingConfigurations = os
  .route({
    method: 'GET',
    path: '/app-instances/{appInstanceArn}/streaming-configurations',
    description: 'Gets the streaming settings for an <code>AppInstance</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
    }),
  )
  .output(GetAppInstanceStreamingConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppInstancesAppInstanceArnStreamingConfigurations = os
  .route({
    method: 'PUT',
    path: '/app-instances/{appInstanceArn}/streaming-configurations',
    description: 'The data streaming configurations of an <code>AppInstance</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
      AppInstanceStreamingConfigurations: v.pipe(
        v.pipe(v.array(AppInstanceStreamingConfigurationSchema), v.minLength(1), v.maxLength(2)),
        v.description('The streaming configurations set for an <code>AppInstance</code>.'),
      ),
    }),
  )
  .output(PutAppInstanceStreamingConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppInstancesAppInstanceArnStreamingConfigurations = os
  .route({
    method: 'DELETE',
    path: '/app-instances/{appInstanceArn}/streaming-configurations',
    description: 'Deletes the streaming configurations of an <code>AppInstance</code>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppInstancesAppInstanceArnRetentionSettings = os
  .route({
    method: 'GET',
    path: '/app-instances/{appInstanceArn}/retention-settings',
    description: 'Gets the retention settings for an <code>AppInstance</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
    }),
  )
  .output(GetAppInstanceRetentionSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppInstancesAppInstanceArnRetentionSettings = os
  .route({
    method: 'PUT',
    path: '/app-instances/{appInstanceArn}/retention-settings',
    description:
      'Sets the amount of time in days that a given <code>AppInstance</code> retains data.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      appInstanceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
      AppInstanceRetentionSettings: v.pipe(
        v.partial(
          v.object({
            ChannelRetentionSettings: v.intersect([
              ChannelRetentionSettingsSchema,
              v.pipe(
                v.any(),
                v.description('The length of time in days to retain the messages in a channel.'),
              ),
            ]),
          }),
        ),
        v.description(
          'The details of the data-retention settings for an <code>AppInstance</code>.',
        ),
      ),
    }),
  )
  .output(PutAppInstanceRetentionSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
