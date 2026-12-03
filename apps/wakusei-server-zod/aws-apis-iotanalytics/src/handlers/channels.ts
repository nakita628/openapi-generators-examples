import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
    z.object({
      channelName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the channel.' }),
      channelStorage: z
        .object({
          serviceManagedS3: z
            .intersection(
              ServiceManagedChannelS3StorageSchema,
              z
                .any()
                .meta({
                  description:
                    "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
                }),
            )
            .exactOptional(),
          customerManagedS3: z
            .intersection(
              CustomerManagedChannelS3StorageSchema,
              z
                .any()
                .meta({
                  description:
                    "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
        })
        .exactOptional(),
      retentionPeriod: z
        .object({
          unlimited: z
            .intersection(
              UnlimitedRetentionPeriodSchema,
              z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
            )
            .exactOptional(),
          numberOfDays: z
            .intersection(
              RetentionPeriodInDaysSchema,
              z
                .any()
                .meta({
                  description:
                    'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'How long, in days, message data is kept.' })
        .exactOptional(),
      tags: z
        .array(TagSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Metadata which can be used to manage the channel.' })
        .exactOptional(),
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
    z.object({
      channelName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
      includeStatistics: z.stringbool().exactOptional(),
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
    z.object({
      channelName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
      channelStorage: z
        .object({
          serviceManagedS3: z
            .intersection(
              ServiceManagedChannelS3StorageSchema,
              z
                .any()
                .meta({
                  description:
                    "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
                }),
            )
            .exactOptional(),
          customerManagedS3: z
            .intersection(
              CustomerManagedChannelS3StorageSchema,
              z
                .any()
                .meta({
                  description:
                    "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
        })
        .exactOptional(),
      retentionPeriod: z
        .object({
          unlimited: z
            .intersection(
              UnlimitedRetentionPeriodSchema,
              z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
            )
            .exactOptional(),
          numberOfDays: z
            .intersection(
              RetentionPeriodInDaysSchema,
              z
                .any()
                .meta({
                  description:
                    'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'How long, in days, message data is kept.' })
        .exactOptional(),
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
    z.object({
      channelName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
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
    z.object({
      channelName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
      maxMessages: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10),
        )
        .exactOptional(),
      startTime: z.iso.datetime({ offset: true }).exactOptional(),
      endTime: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(SampleChannelDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
