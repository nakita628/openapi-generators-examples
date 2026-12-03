import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const appInstancesRouter = t.router({
  getAppInstances: t.procedure
    .input(
      z.object({
        'max-results': z.int().min(1).max(50).exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAppInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppInstances: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
          )
          .min(1)
          .max(256)
          .meta({ description: 'The name of the <code>AppInstance</code>.' }),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(2)
          .max(64)
          .meta({
            description: 'The <code>ClientRequestToken</code> of the <code>AppInstance</code>.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Tags assigned to the <code>AppInstance</code>.' })
          .exactOptional(),
      }),
    )
    .output(CreateAppInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnAdmins: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        'max-results': z.int().min(1).max(50).exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAppInstanceAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppInstancesAppInstanceArnAdmins: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        AppInstanceAdminArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({
            description: 'The ARN of the administrator of the current <code>AppInstance</code>.',
          }),
      }),
    )
    .output(CreateAppInstanceAdminResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArn: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(DescribeAppInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArn: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        Name: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
          )
          .min(1)
          .max(256)
          .meta({ description: 'The name that you want to change.' }),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The metadata that you want to change.' })
          .exactOptional(),
      }),
    )
    .output(UpdateAppInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArn: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnAdminsAppInstanceAdminArn: t.procedure
    .input(
      z.object({
        appInstanceAdminArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(DescribeAppInstanceAdminResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn: t.procedure
    .input(
      z.object({
        appInstanceAdminArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(GetAppInstanceStreamingConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        AppInstanceStreamingConfigurations: z
          .array(AppInstanceStreamingConfigurationSchema)
          .min(1)
          .max(2)
          .meta({
            description: 'The streaming configurations set for an <code>AppInstance</code>.',
          }),
      }),
    )
    .output(PutAppInstanceStreamingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnRetentionSettings: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(GetAppInstanceRetentionSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArnRetentionSettings: t.procedure
    .input(
      z.object({
        appInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        AppInstanceRetentionSettings: z
          .object({
            ChannelRetentionSettings: z
              .intersection(
                ChannelRetentionSettingsSchema,
                z
                  .any()
                  .meta({
                    description: 'The length of time in days to retain the messages in a channel.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The details of the data-retention settings for an <code>AppInstance</code>.',
          }),
      }),
    )
    .output(PutAppInstanceRetentionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
