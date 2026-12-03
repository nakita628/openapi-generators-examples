import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BasicChannelBaseSchema,
  BasicChannelSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsStreamIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ stream_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              subscribers: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'A list containing the IDs of all active users who are subscribed\nto the channel.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'subscribers'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [{ result: 'success', msg: '', subscribers: [11, 26] }],
            })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_web_public: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_subscribed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          exclude_archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_all_active: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_all: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_owner_subscribed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_can_access_content: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              streams: Schema.optionalKey(
                Schema.Array(
                  (() => {
                    const M0 = BasicChannelBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        stream_id: Schema.Unknown,
                        name: Schema.Unknown,
                        is_archived: Schema.Unknown,
                        description: Schema.Unknown,
                        date_created: Schema.Unknown,
                        creator_id: Schema.NullOr(Schema.Unknown),
                        invite_only: Schema.Unknown,
                        rendered_description: Schema.Unknown,
                        is_web_public: Schema.Unknown,
                        stream_post_policy: Schema.Unknown,
                        message_retention_days: Schema.NullOr(Schema.Unknown),
                        default_push_notifications: Schema.Unknown,
                        history_public_to_subscribers: Schema.Unknown,
                        topics_policy: Schema.optionalKey(Schema.Unknown),
                        first_message_id: Schema.NullOr(Schema.Unknown),
                        folder_id: Schema.NullOr(Schema.Unknown),
                        is_recently_active: Schema.Unknown,
                        is_announcement_only: Schema.Unknown,
                        can_add_subscribers_group: Schema.optionalKey(Schema.Unknown),
                        can_remove_subscribers_group: Schema.Unknown,
                        can_administer_channel_group: Schema.optionalKey(Schema.Unknown),
                        can_delete_any_message_group: Schema.optionalKey(Schema.Unknown),
                        can_delete_own_message_group: Schema.optionalKey(Schema.Unknown),
                        can_move_messages_out_of_channel_group: Schema.optionalKey(Schema.Unknown),
                        can_move_messages_within_channel_group: Schema.optionalKey(Schema.Unknown),
                        can_send_message_group: Schema.optionalKey(Schema.Unknown),
                        can_resolve_topics_group: Schema.optionalKey(Schema.Unknown),
                        can_subscribe_group: Schema.Unknown,
                        can_create_topic_group: Schema.optionalKey(Schema.Unknown),
                        subscriber_count: Schema.Unknown,
                        stream_weekly_traffic: Schema.NullOr(
                          Schema.Number.check(Schema.isInt()),
                        ).annotate({
                          description:
                            'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously,\nthis statistic was available only in subscription objects.\n',
                        }),
                        is_default: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Only present when [`include_default`][include_default]\nparameter is `true`.\n\nWhether the given channel is a\n[default channel](/help/set-default-channels-for-new-users).\n\n[include_default]: /api/get-streams#parameter-include_default\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'stream_id',
                            'name',
                            'is_archived',
                            'description',
                            'date_created',
                            'creator_id',
                            'invite_only',
                            'rendered_description',
                            'is_web_public',
                            'stream_post_policy',
                            'message_retention_days',
                            'default_push_notifications',
                            'history_public_to_subscribers',
                            'topics_policy',
                            'first_message_id',
                            'folder_id',
                            'is_recently_active',
                            'is_announcement_only',
                            'can_add_subscribers_group',
                            'can_remove_subscribers_group',
                            'can_administer_channel_group',
                            'can_delete_any_message_group',
                            'can_delete_own_message_group',
                            'can_move_messages_out_of_channel_group',
                            'can_move_messages_within_channel_group',
                            'can_send_message_group',
                            'can_resolve_topics_group',
                            'can_subscribe_group',
                            'can_create_topic_group',
                            'subscriber_count',
                            'stream_weekly_traffic',
                            'is_default',
                          ].includes(key),
                        ),
                      ),
                    )
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ).annotate({
                  description:
                    'A list of channel objects with details on the requested channels.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'streams'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  msg: '',
                  result: 'success',
                  streams: [
                    {
                      can_add_subscribers_group: 10,
                      can_remove_subscribers_group: 10,
                      can_subscribe_group: 10,
                      creator_id: null,
                      date_created: 1691057093,
                      description: 'A private channel',
                      first_message_id: 18,
                      folder_id: 1,
                      is_recently_active: true,
                      history_public_to_subscribers: false,
                      invite_only: true,
                      is_announcement_only: false,
                      is_archived: false,
                      is_default: false,
                      is_web_public: false,
                      message_retention_days: null,
                      default_push_notifications: false,
                      name: 'management',
                      rendered_description: '<p>A private channel</p>',
                      stream_id: 2,
                      stream_post_policy: 1,
                      stream_weekly_traffic: null,
                      subscriber_count: 20,
                    },
                    {
                      can_add_subscribers_group: 9,
                      can_remove_subscribers_group: 9,
                      can_subscribe_group: 10,
                      creator_id: 12,
                      date_created: 1691057093,
                      description: 'A default public channel',
                      first_message_id: 21,
                      folder_id: null,
                      is_recently_active: true,
                      history_public_to_subscribers: true,
                      invite_only: false,
                      is_announcement_only: false,
                      is_archived: false,
                      is_default: true,
                      is_web_public: false,
                      message_retention_days: null,
                      default_push_notifications: false,
                      name: 'welcome',
                      rendered_description: '<p>A default public channel</p>',
                      stream_id: 1,
                      stream_post_policy: 1,
                      stream_weekly_traffic: null,
                      subscriber_count: 10,
                    },
                  ],
                },
              ],
            })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStreamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ stream_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              stream: Schema.optionalKey(BasicChannelSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'stream'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  msg: '',
                  result: 'success',
                  stream: {
                    description: 'A Scandinavian country',
                    first_message_id: 1,
                    folder_id: 1,
                    is_recently_active: true,
                    history_public_to_subscribers: true,
                    date_created: 1691057093,
                    creator_id: null,
                    invite_only: false,
                    is_announcement_only: false,
                    is_archived: false,
                    is_web_public: false,
                    message_retention_days: null,
                    default_push_notifications: false,
                    name: 'Denmark',
                    rendered_description: '<p>A Scandinavian country</p>',
                    stream_id: 7,
                    stream_post_policy: 1,
                    can_add_subscribers_group: 2,
                    can_remove_subscribers_group: 2,
                    can_subscribe_group: 2,
                    stream_weekly_traffic: null,
                    subscriber_count: 12,
                  },
                },
              ],
            })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStreamsStreamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ stream_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStreamsStreamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ stream_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStreamIdEmailAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream_id: Schema.Number.check(Schema.isInt()),
          sender_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              email: Schema.optionalKey(
                Schema.String.annotate({ description: 'Email address of the channel.\n' }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'email'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  result: 'success',
                  msg: '',
                  email: 'test.af64447e9e39374841063747ade8e6b0.show-sender@testserver',
                },
              ],
            })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsStreamIdDeleteTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ stream_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              complete: Schema.Boolean.annotate({
                description:
                  'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'complete'].includes(key),
                ),
              ),
            )
            .annotate({ jsonSchemaExamples: [{ msg: '', result: 'success', complete: true }] })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
