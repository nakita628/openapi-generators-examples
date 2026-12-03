import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const appInstancesRouter = t.router({
  getAppInstances: t.procedure
    .input(
      v.partial(
        v.object({
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          'next-token': v.pipe(
            v.string(),
            v.regex(/.*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListAppInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppInstances: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnAdmins: t.procedure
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
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAppInstanceAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppInstancesAppInstanceArnAdmins: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArn: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnAdminsAppInstanceAdminArn: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnRetentionSettings: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArnRetentionSettings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
