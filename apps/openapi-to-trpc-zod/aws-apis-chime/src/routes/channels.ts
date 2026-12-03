import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchCreateChannelMembershipResponseSchema,
  ChimeArnSchema,
  CreateChannelBanResponseSchema,
  CreateChannelMembershipResponseSchema,
  CreateChannelModeratorResponseSchema,
  CreateChannelResponseSchema,
  DescribeChannelBanResponseSchema,
  DescribeChannelMembershipForAppInstanceUserResponseSchema,
  DescribeChannelMembershipResponseSchema,
  DescribeChannelModeratedByAppInstanceUserResponseSchema,
  DescribeChannelModeratorResponseSchema,
  DescribeChannelResponseSchema,
  GetChannelMessageResponseSchema,
  ListChannelBansResponseSchema,
  ListChannelMembershipsResponseSchema,
  ListChannelMessagesResponseSchema,
  ListChannelModeratorsResponseSchema,
  RedactChannelMessageResponseSchema,
  SendChannelMessageResponseSchema,
  TagSchema,
  UpdateChannelMessageResponseSchema,
  UpdateChannelReadMarkerResponseSchema,
  UpdateChannelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  postChannelsChannelArnMembershipsOperationBatchCreate: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        operation: z.literal('batch-create'),
        Type: z
          .enum(['DEFAULT', 'HIDDEN'])
          .meta({
            description:
              'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
          })
          .exactOptional(),
        MemberArns: z
          .array(ChimeArnSchema)
          .min(1)
          .max(100)
          .meta({ description: 'The ARNs of the members you want to add to the channel.' }),
      }),
    )
    .output(BatchCreateChannelMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      z.object({
        AppInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({ description: 'The ARN of the channel request.' }),
        Name: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
          )
          .min(1)
          .max(256)
          .meta({ description: 'The name of the channel.' }),
        Mode: z
          .enum(['UNRESTRICTED', 'RESTRICTED'])
          .meta({
            description:
              'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
          })
          .exactOptional(),
        Privacy: z
          .enum(['PUBLIC', 'PRIVATE'])
          .meta({
            description:
              "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
          })
          .exactOptional(),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The metadata of the creation request. Limited to 1KB and UTF-8.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(2)
          .max(64)
          .meta({
            description: 'The client token for the request. An <code>Idempotency</code> token.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The tags for the creation request.' })
          .exactOptional(),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnBans: t.procedure
    .input(
      z.object({
        channelArn: z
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
    .output(ListChannelBansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnBans: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        MemberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({ description: 'The ARN of the member being banned.' }),
      }),
    )
    .output(CreateChannelBanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnMemberships: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        type: z.enum(['DEFAULT', 'HIDDEN']).exactOptional(),
        'max-results': z.int().min(1).max(50).exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMemberships: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        MemberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({ description: 'The ARN of the member you want to add to the channel.' }),
        Type: z
          .enum(['DEFAULT', 'HIDDEN'])
          .meta({
            description:
              'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
          }),
      }),
    )
    .output(CreateChannelMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnModerators: t.procedure
    .input(
      z.object({
        channelArn: z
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
    .output(ListChannelModeratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnModerators: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        ChannelModeratorArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({ description: 'The ARN of the moderator.' }),
      }),
    )
    .output(CreateChannelModeratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArn: t.procedure
    .input(
      z.object({
        channelArn: z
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
          .meta({ description: 'The name of the channel.' }),
        Mode: z
          .enum(['UNRESTRICTED', 'RESTRICTED'])
          .meta({ description: 'The mode of the update request.' }),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The metadata for the update request.' })
          .exactOptional(),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArn: t.procedure
    .input(
      z.object({
        channelArn: z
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
  getChannelsChannelArnBansMemberArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        memberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(DescribeChannelBanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnBansMemberArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        memberArn: z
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
  getChannelsChannelArnMembershipsMemberArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        memberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(DescribeChannelMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnMembershipsMemberArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        memberArn: z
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
  getChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        messageId: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetChannelMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        messageId: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(1)
          .max(128),
        Content: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(4096)
          .meta({ description: 'The content of the message being updated.' })
          .exactOptional(),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The metadata of the message being updated.' })
          .exactOptional(),
      }),
    )
    .output(UpdateChannelMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        messageId: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnModeratorsChannelModeratorArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        channelModeratorArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(DescribeChannelModeratorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnModeratorsChannelModeratorArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        channelModeratorArn: z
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
  getChannelsChannelArnScopeAppInstanceUserMembershipAppInstanceUserArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        'app-instance-user-arn': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        scope: z.literal('app-instance-user-membership'),
      }),
    )
    .output(DescribeChannelMembershipForAppInstanceUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnScopeAppInstanceUserModeratedChannelAppInstanceUserArn: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        'app-instance-user-arn': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        scope: z.literal('app-instance-user-moderated-channel'),
      }),
    )
    .output(DescribeChannelModeratedByAppInstanceUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnMessages: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        'sort-order': z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        'not-before': z.iso.datetime({ offset: true }).exactOptional(),
        'not-after': z.iso.datetime({ offset: true }).exactOptional(),
        'max-results': z.int().min(1).max(50).exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMessages: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        Content: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .meta({ description: 'The content of the message.' }),
        Type: z
          .enum(['STANDARD', 'CONTROL'])
          .meta({
            description: 'The type of message, <code>STANDARD</code> or <code>CONTROL</code>.',
          }),
        Persistence: z
          .enum(['PERSISTENT', 'NON_PERSISTENT'])
          .meta({
            description:
              'Boolean that controls whether the message is persisted on the back end. Required.',
          }),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The optional metadata for each message.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(2)
          .max(64)
          .meta({ description: 'The <code>Idempotency</code> token for each client request.' }),
      }),
    )
    .output(SendChannelMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMessagesMessageIdOperationRedact: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        messageId: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(1)
          .max(128),
        operation: z.literal('redact'),
      }),
    )
    .output(RedactChannelMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArnReadMarker: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    )
    .output(UpdateChannelReadMarkerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
