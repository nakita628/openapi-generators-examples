import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelName: t.procedure
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        includeStatistics: z.boolean().exactOptional(),
      }),
    )
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelName: t.procedure
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelNameSample: t.procedure
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        maxMessages: z.int().min(1).max(10).exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(SampleChannelDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
