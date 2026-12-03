import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        operation: v.literal('batch-create'),
        Type: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'HIDDEN']),
            v.description(
              'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
            ),
          ),
        ),
        MemberArns: v.pipe(
          v.pipe(v.array(ChimeArnSchema), v.minLength(1), v.maxLength(100)),
          v.description('The ARNs of the members you want to add to the channel.'),
        ),
      }),
    )
    .output(BatchCreateChannelMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      v.object({
        AppInstanceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the channel request.'),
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
          v.description('The name of the channel.'),
        ),
        Mode: v.optional(
          v.pipe(
            v.picklist(['UNRESTRICTED', 'RESTRICTED']),
            v.description(
              'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
            ),
          ),
        ),
        Privacy: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
            ),
          ),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata of the creation request. Limited to 1KB and UTF-8.'),
          ),
        ),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The client token for the request. An <code>Idempotency</code> token.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('The tags for the creation request.'),
          ),
        ),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnBans: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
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
    .output(ListChannelBansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnBans: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        MemberArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the member being banned.'),
        ),
      }),
    )
    .output(CreateChannelBanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnMemberships: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        type: v.optional(v.picklist(['DEFAULT', 'HIDDEN'])),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMemberships: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        MemberArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the member you want to add to the channel.'),
        ),
        Type: v.pipe(
          v.picklist(['DEFAULT', 'HIDDEN']),
          v.description(
            'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
          ),
        ),
      }),
    )
    .output(CreateChannelMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnModerators: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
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
    .output(ListChannelModeratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnModerators: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        ChannelModeratorArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the moderator.'),
        ),
      }),
    )
    .output(CreateChannelModeratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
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
          v.description('The name of the channel.'),
        ),
        Mode: v.pipe(
          v.picklist(['UNRESTRICTED', 'RESTRICTED']),
          v.description('The mode of the update request.'),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata for the update request.'),
          ),
        ),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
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
  getChannelsChannelArnBansMemberArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        memberArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeChannelBanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnBansMemberArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        memberArn: v.pipe(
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
  getChannelsChannelArnMembershipsMemberArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        memberArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeChannelMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnMembershipsMemberArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        memberArn: v.pipe(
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
  getChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        messageId: v.pipe(
          v.string(),
          v.regex(/[-_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetChannelMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        messageId: v.pipe(
          v.string(),
          v.regex(/[-_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(4096)),
            v.description('The content of the message being updated.'),
          ),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata of the message being updated.'),
          ),
        ),
      }),
    )
    .output(UpdateChannelMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        messageId: v.pipe(
          v.string(),
          v.regex(/[-_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnModeratorsChannelModeratorArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        channelModeratorArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeChannelModeratorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnModeratorsChannelModeratorArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        channelModeratorArn: v.pipe(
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
  getChannelsChannelArnScopeAppInstanceUserMembershipAppInstanceUserArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'app-instance-user-arn': v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        scope: v.literal('app-instance-user-membership'),
      }),
    )
    .output(DescribeChannelMembershipForAppInstanceUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnScopeAppInstanceUserModeratedChannelAppInstanceUserArn: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'app-instance-user-arn': v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        scope: v.literal('app-instance-user-moderated-channel'),
      }),
    )
    .output(DescribeChannelModeratedByAppInstanceUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnMessages: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'sort-order': v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        'not-before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'not-after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMessages: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        Content: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1)),
          v.description('The content of the message.'),
        ),
        Type: v.pipe(
          v.picklist(['STANDARD', 'CONTROL']),
          v.description('The type of message, <code>STANDARD</code> or <code>CONTROL</code>.'),
        ),
        Persistence: v.pipe(
          v.picklist(['PERSISTENT', 'NON_PERSISTENT']),
          v.description(
            'Boolean that controls whether the message is persisted on the back end. Required.',
          ),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The optional metadata for each message.'),
          ),
        ),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The <code>Idempotency</code> token for each client request.'),
        ),
      }),
    )
    .output(SendChannelMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMessagesMessageIdOperationRedact: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        messageId: v.pipe(
          v.string(),
          v.regex(/[-_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        operation: v.literal('redact'),
      }),
    )
    .output(RedactChannelMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArnReadMarker: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(UpdateChannelReadMarkerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
