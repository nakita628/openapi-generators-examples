import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          operation: Schema.Literal('batch-create'),
          Type: Schema.optionalKey(
            Schema.Literals(['DEFAULT', 'HIDDEN']).annotate({
              description:
                'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
            }),
          ),
          MemberArns: Schema.Array(ChimeArnSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({ description: 'The ARNs of the members you want to add to the channel.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCreateChannelMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AppInstanceArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ).annotate({ description: 'The ARN of the channel request.' }),
          Name: Schema.String.check(
            Schema.isPattern(
              /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the channel.' }),
          Mode: Schema.optionalKey(
            Schema.Literals(['UNRESTRICTED', 'RESTRICTED']).annotate({
              description:
                'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
            }),
          ),
          Privacy: Schema.optionalKey(
            Schema.Literals(['PUBLIC', 'PRIVATE']).annotate({
              description:
                "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
            }),
          ),
          Metadata: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'The metadata of the creation request. Limited to 1KB and UTF-8.',
            }),
          ),
          ClientRequestToken: Schema.String.check(
            Schema.isPattern(/[-_a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description: 'The client token for the request. An <code>Idempotency</code> token.',
          }),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(50))
              .annotate({ description: 'The tags for the creation request.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnBans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChannelBansResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnBans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          MemberArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ).annotate({ description: 'The ARN of the member being banned.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChannelBanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          type: Schema.optionalKey(Schema.Literals(['DEFAULT', 'HIDDEN'])),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChannelMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          MemberArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ).annotate({ description: 'The ARN of the member you want to add to the channel.' }),
          Type: Schema.Literals(['DEFAULT', 'HIDDEN']).annotate({
            description:
              'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChannelMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChannelModeratorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          ChannelModeratorArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ).annotate({ description: 'The ARN of the moderator.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChannelModeratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeChannelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          Name: Schema.String.check(
            Schema.isPattern(
              /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the channel.' }),
          Mode: Schema.Literals(['UNRESTRICTED', 'RESTRICTED']).annotate({
            description: 'The mode of the update request.',
          }),
          Metadata: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The metadata for the update request.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnBansMemberArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          memberArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeChannelBanResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnBansMemberArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          memberArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnMembershipsMemberArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          memberArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeChannelMembershipResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnMembershipsMemberArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          memberArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          messageId: Schema.String.check(
            Schema.isPattern(/[-_a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChannelMessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          messageId: Schema.String.check(
            Schema.isPattern(/[-_a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Content: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'The content of the message being updated.' }),
          ),
          Metadata: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The metadata of the message being updated.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChannelMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          messageId: Schema.String.check(
            Schema.isPattern(/[-_a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnModeratorsChannelModeratorArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          channelModeratorArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeChannelModeratorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelArnModeratorsChannelModeratorArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          channelModeratorArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnScopeAppInstanceUserMembershipAppInstanceUserArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          'app-instance-user-arn': Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          scope: Schema.Literal('app-instance-user-membership'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeChannelMembershipForAppInstanceUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnScopeAppInstanceUserModeratedChannelAppInstanceUserArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          'app-instance-user-arn': Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          scope: Schema.Literal('app-instance-user-moderated-channel'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeChannelModeratedByAppInstanceUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelArnMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          'sort-order': Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          'not-before': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'not-after': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChannelMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          Content: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The content of the message.' }),
          Type: Schema.Literals(['STANDARD', 'CONTROL']).annotate({
            description: 'The type of message, <code>STANDARD</code> or <code>CONTROL</code>.',
          }),
          Persistence: Schema.Literals(['PERSISTENT', 'NON_PERSISTENT']).annotate({
            description:
              'Boolean that controls whether the message is persisted on the back end. Required.',
          }),
          Metadata: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The optional metadata for each message.' }),
          ),
          ClientRequestToken: Schema.String.check(
            Schema.isPattern(/[-_a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description: 'The <code>Idempotency</code> token for each client request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendChannelMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelArnMessagesMessageIdOperationRedact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
          messageId: Schema.String.check(
            Schema.isPattern(/[-_a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          operation: Schema.Literal('redact'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RedactChannelMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelArnReadMarker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChannelReadMarkerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
