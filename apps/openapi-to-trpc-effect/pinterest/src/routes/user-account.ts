import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountSchema,
  AnalyticsResponseSchema,
  BoardSchema,
  FollowUserSchema,
  LinkedBusinessSchema,
  QuerymetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  TopPinsAnalyticsResponseSchema,
  TopPinsSortBySchema,
  TopVideoPinsAnalyticsResponseSchema,
  TopVideoPinsSortBySchema,
  UserFollowingFeedTypeSchema,
  UserWebsiteSchema,
  UserWebsiteVerificationSchema,
  WebsiteVerificationMethodSchema,
} from '../components'

const t = initTRPC.create()

export const userAccountRouter = t.router({
  getUserAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefault(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(Schema.Array(QuerymetrictypesItemsSchema)),
          split_field: Schema.Literals([
            'NO_SPLIT',
            'APP_TYPE',
            'OWNED_CONTENT',
            'SOURCE',
            'PIN_FORMAT',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('NO_SPLIT'))),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalyticsTopPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          sort_by: TopPinsSortBySchema,
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefault(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(Schema.Array(QuerymetrictypesItemsSchema)),
          num_of_pins: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          created_in_last_n_days: Schema.optionalKey(Schema.Literal(30)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopPinsAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalyticsTopVideoPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          sort_by: TopVideoPinsSortBySchema,
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefault(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(Schema.Array(QueryvideopinmetrictypesItemsSchema)),
          num_of_pins: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          created_in_last_n_days: Schema.optionalKey(Schema.Literal(30)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopVideoPinsAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountBusinesses: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LinkedBusinessSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(FollowUserSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          explicit_following: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          feed_type: Schema.optionalKey(UserFollowingFeedTypeSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(FollowUserSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowingBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          explicit_following: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(BoardSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountFollowingUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.check(Schema.isPattern(/(?!^\d+$)^.+$/)),
          auto_follow: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '  Whether this request comes as result of auto-follow after clicking on a link.\n  Follow links can be used by partners on their site or in emails.\n  Only selected partners can be followed this way. We verify that partner can be auto-followed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FollowUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountWebsites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(UserWebsiteSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountWebsites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          verification_method: WebsiteVerificationMethodSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('METATAG')),
          ).annotate({ description: 'Method used to verify website ownership.' }),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: 'Website with path or domain only' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWebsiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserAccountWebsites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ website: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserWebsiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountWebsitesVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWebsiteVerificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
