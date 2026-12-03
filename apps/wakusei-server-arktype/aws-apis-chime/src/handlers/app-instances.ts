import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next-token?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      Name: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the <code>AppInstance</code>.'),
      'Metadata?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
        ),
      ClientRequestToken: type('string')
        .and(/[-_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The <code>ClientRequestToken</code> of the <code>AppInstance</code>.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Tags assigned to the <code>AppInstance</code>.'),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next-token?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      AppInstanceAdminArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The ARN of the administrator of the current <code>AppInstance</code>.'),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      Name: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name that you want to change.'),
      'Metadata?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The metadata that you want to change.'),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
    type({
      appInstanceAdminArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
    type({
      appInstanceAdminArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      AppInstanceStreamingConfigurations: type(
        type(AppInstanceStreamingConfigurationSchema).array(),
      )
        .and(type('1 <= unknown[] <= 2'))
        .describe('The streaming configurations set for an <code>AppInstance</code>.'),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
    type({
      appInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      AppInstanceRetentionSettings: type({
        'ChannelRetentionSettings?': type(ChannelRetentionSettingsSchema).and(
          type('unknown').describe(
            'The length of time in days to retain the messages in a channel.',
          ),
        ),
      }).describe('The details of the data-retention settings for an <code>AppInstance</code>.'),
    }),
  )
  .output(PutAppInstanceRetentionSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
