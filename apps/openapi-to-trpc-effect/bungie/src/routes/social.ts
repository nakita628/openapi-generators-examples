import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SocialFriendsBungieFriendListResponseSchema,
  SocialFriendsBungieFriendRequestListResponseSchema,
  SocialFriendsPlatformFriendResponseSchema,
} from '../components'

const t = initTRPC.create()

export const SocialRouter = t.router({
  getSocialFriends: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(SocialFriendsBungieFriendListResponseSchema),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialFriendsRequests: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(SocialFriendsBungieFriendRequestListResponseSchema),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsAddMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Boolean),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsAcceptMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Boolean),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsDeclineMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Boolean),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRemoveMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Boolean),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsRemoveMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Boolean),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialPlatformFriendsFriendPlatformPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          friendPlatform: Schema.Number.check(Schema.isInt32()),
          page: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(SocialFriendsPlatformFriendResponseSchema),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
