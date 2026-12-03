import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateChannelResponseSchema,
  CustomerManagedChannelS3StorageSchema,
  DescribeChannelResponseSchema,
  ListChannelsResponseSchema,
  RetentionPeriodInDaysSchema,
  SampleChannelDataResponseSchema,
  ServiceManagedChannelS3StorageSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
} from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    description: 'Retrieves a list of channels.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannels = os
  .route({
    method: 'POST',
    path: '/channels',
    description:
      'Used to create a channel. A channel collects data from an MQTT topic and archives the raw, unprocessed messages before publishing the data to a pipeline.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      channelName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the channel.'),
      'channelStorage?': type({
        'serviceManagedS3?': type(ServiceManagedChannelS3StorageSchema).and(
          type('unknown').describe(
            "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
          ),
        ),
        'customerManagedS3?': type(CustomerManagedChannelS3StorageSchema).and(
          type('unknown').describe(
            "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
          ),
        ),
      }).describe(
        "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
      ),
      'retentionPeriod?': type({
        'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
          type('unknown').describe('If true, message data is kept indefinitely.'),
        ),
        'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
          type('unknown').describe(
            'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
          ),
        ),
      }).describe('How long, in days, message data is kept.'),
      'tags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Metadata which can be used to manage the channel.'),
    }),
  )
  .output(CreateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelName = os
  .route({
    method: 'GET',
    path: '/channels/{channelName}',
    description: 'Retrieves information about a channel.',
    successDescription: 'Success',
  })
  .input(
    type({
      channelName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'includeStatistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DescribeChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelName = os
  .route({
    method: 'PUT',
    path: '/channels/{channelName}',
    description: 'Used to update the settings of a channel.',
    successDescription: 'Success',
  })
  .input(
    type({
      channelName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'channelStorage?': type({
        'serviceManagedS3?': type(ServiceManagedChannelS3StorageSchema).and(
          type('unknown').describe(
            "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
          ),
        ),
        'customerManagedS3?': type(CustomerManagedChannelS3StorageSchema).and(
          type('unknown').describe(
            "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
          ),
        ),
      }).describe(
        "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
      ),
      'retentionPeriod?': type({
        'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
          type('unknown').describe('If true, message data is kept indefinitely.'),
        ),
        'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
          type('unknown').describe(
            'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
          ),
        ),
      }).describe('How long, in days, message data is kept.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelName = os
  .route({
    method: 'DELETE',
    path: '/channels/{channelName}',
    description: 'Deletes the specified channel.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      channelName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelNameSample = os
  .route({
    method: 'GET',
    path: '/channels/{channelName}/sample',
    description:
      'Retrieves a sample of messages from the specified channel ingested during the specified timeframe. Up to 10 messages can be retrieved.',
    successDescription: 'Success',
  })
  .input(
    type({
      channelName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'maxMessages?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(SampleChannelDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
