import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ConfigUserThemeSchema,
  UserGeneralUserSchema,
  UserHardLinkedUserMembershipSchema,
  UserModelsGetCredentialTypesForAccountResponseSchema,
  UserUserMembershipDataSchema,
  UserUserSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const UserRouter = t.router({
  getUserGetBungieNetUserByIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(UserGeneralUserSchema),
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
  getUserGetSanitizedPlatformDisplayNamesMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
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
  getUserGetCredentialTypesForTargetAccountMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(
            Schema.Array(UserModelsGetCredentialTypesForAccountResponseSchema),
          ),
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
  getUserGetAvailableThemes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Array(ConfigUserThemeSchema)),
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
  getUserGetMembershipsByIdMembershipIdMembershipType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          membershipType: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(UserUserMembershipDataSchema),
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
  getUserGetMembershipsForCurrentUser: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(UserUserMembershipDataSchema),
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
  getUserGetMembershipFromHardLinkedCredentialCrTypeCredential: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credential: Schema.String,
          crType: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(UserHardLinkedUserMembershipSchema),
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
  getUserSearchPrefixDisplayNamePrefixPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayNamePrefix: Schema.String,
          page: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(UserUserSearchResponseSchema),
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
  postUserSearchGlobalNamePage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()),
          displayNamePrefix: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(UserUserSearchResponseSchema),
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
})
