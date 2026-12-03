import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  IgnoredParametersSuccessSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  LegacyPresenceFormatSchema,
  ModernPresenceFormatSchema,
  ProfileDataSchema,
  SubscriptionSchema,
  UserSchema,
  UserStatusSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_gravatar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_custom_profile_fields: Schema.Boolean.pipe(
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
              members: Schema.optionalKey(
                Schema.Array(UserSchema).annotate({
                  description:
                    'A list of `user` objects, each containing details about a user in the\norganization.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'members'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  msg: '',
                  result: 'success',
                  members: [
                    {
                      is_active: true,
                      email: 'AARON@zulip.com',
                      delivery_email: null,
                      is_admin: false,
                      is_owner: false,
                      role: 400,
                      avatar_url:
                        'https://secure.gravatar.com/avatar/818c212b9f8830dfef491b3f7da99a14?d=identicon&version=1',
                      bot_type: null,
                      timezone: '',
                      is_bot: false,
                      user_id: 7,
                      profile_data: {},
                      is_guest: false,
                      date_joined: '2019-10-20T07:50:53.728864+00:00',
                      full_name: 'aaron',
                      is_imported_stub: false,
                    },
                    {
                      date_joined: '2019-10-20T07:50:53.729659+00:00',
                      full_name: 'King Hamlet',
                      is_guest: false,
                      profile_data: {
                        '1': {
                          value: '+0-11-23-456-7890',
                          rendered_value: '<p>+0-11-23-456-7890</p>',
                        },
                        '2': {
                          value:
                            'I am:\n* The prince of Denmark\n* Nephew to the usurping Claudius',
                          rendered_value:
                            '<p>I am:</p>\n<ul>\n<li>The prince of Denmark</li>\n<li>Nephew to the usurping Claudius</li>\n</ul>',
                        },
                        '3': { rendered_value: '<p>Dark chocolate</p>', value: 'Dark chocolate' },
                        '4': { value: '0' },
                        '5': { value: '1900-01-01' },
                        '6': { value: 'https://blog.zulig.org' },
                        '7': { value: '[11]' },
                        '8': { value: 'zulipbot' },
                      },
                      user_id: 10,
                      is_bot: false,
                      bot_type: null,
                      timezone: '',
                      is_admin: false,
                      is_owner: false,
                      role: 400,
                      avatar_url:
                        'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                      is_active: true,
                      email: 'hamlet@zulip.com',
                      delivery_email: null,
                      is_imported_stub: false,
                    },
                    {
                      bot_owner_id: 11,
                      is_guest: false,
                      date_joined: '2019-10-20T12:52:17.862053+00:00',
                      full_name: "Iago's Bot",
                      email: 'iago-bot@zulipdev.com',
                      delivery_email: 'iago-bot@zulipdev.com',
                      is_active: true,
                      avatar_url:
                        'https://secure.gravatar.com/avatar/7328586831cdbb1627649bd857b1ee8c?d=identicon&version=1',
                      is_admin: false,
                      is_owner: false,
                      role: 400,
                      user_id: 23,
                      bot_type: 1,
                      timezone: '',
                      is_bot: true,
                      is_imported_stub: false,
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
  postUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              user_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The ID assigned to the newly created user.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'user_id'].includes(key),
                ),
              ),
            )
            .annotate({ jsonSchemaExamples: [{ msg: '', result: 'success', user_id: 25 }] })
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
  postUsersUserIdReactivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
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
              status: Schema.optionalKey(
                (() => {
                  const M0 = Schema.Unknown.annotate({
                    description:
                      "The status set by the user. Note that, if the user doesn't have a status\ncurrently set, then the returned dictionary will be empty as none of the\nkeys listed below will be present.\n",
                  })
                  const M1 = UserStatusSchema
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
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'status'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  result: 'success',
                  msg: '',
                  status: {
                    status_text: 'on vacation',
                    emoji_name: 'car',
                    emoji_code: '1f697',
                    reaction_type: 'unicode_emoji',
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
  postUsersUserIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOrEmailPresence: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id_or_email: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              server_timestamp: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The time when the server fetched the `presence` data\nincluded in the response. Matches the similar field\nin other presence responses.\n\n**Changes**: New in Zulip 12.0 (feature level 497).\n',
                }),
              ),
              presence: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    active_timestamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The UNIX timestamp of the last time a client connected\nto Zulip reported that the user was actually present.\n',
                      }),
                    ),
                    idle_timestamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The UNIX timestamp of the last time the user had a\nclient connected to Zulip, including idle clients.\n',
                      }),
                    ),
                    website: Schema.StructWithRest(
                      Schema.Struct({
                        status: Schema.optionalKey(
                          Schema.Literals(['idle', 'active']).annotate({
                            description:
                              'The status of the user. Will be either `"idle"` or\n`"active"`.\n',
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['status', 'timestamp'].includes(key)),
                        ),
                      )
                      .annotate({
                        description:
                          'Presence details for the user in the legacy format.\nStarting with Zulip 7.0 (feature level 178), the\n`website` and `aggregated` dictionaries always contain\nidentical data, since the server no longer stores which\nclient submitted presence updates.\n',
                      }),
                    aggregated: Schema.StructWithRest(
                      Schema.Struct({
                        status: Schema.optionalKey(
                          Schema.Literals(['idle', 'active', 'offline']).annotate({
                            description:
                              'The status of the user. Will be either `"idle"`,\n`"active"`, or `"offline"`.\n',
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['status', 'timestamp'].includes(key)),
                        ),
                      )
                      .annotate({
                        description:
                          'Presence details for the user in the legacy format.\nUnlike `website`, the `status` will be `"offline"` if\nthe most recent presence update is older than the\nserver\'s offline threshold.\n',
                      }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['active_timestamp', 'idle_timestamp', 'website', 'aggregated'].includes(
                          key,
                        ),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'An object containing the presence details for the user.\n\nThe object contains both the modern format fields\n(`active_timestamp` and `idle_timestamp`) and the legacy\nformat fields (`website` and `aggregated` dictionaries,\nwhich contain a timestamp and a status string). New\nintegrations should use the modern fields; the legacy\nfields are retained for backwards compatibility.\n\n**Changes**: In Zulip 12.0 (feature level 497),\nthe `website` and `aggregated` legacy dictionaries were\nrestored alongside the modern fields, for backwards\ncompatibility with integrations written against earlier\nversions of the API.\n\nIn Zulip 12.0 (feature level 487), the `active_timestamp`\nand `idle_timestamp` fields were added to this object, and\nthe `website` and `aggregated` dictionaries were\ntemporarily removed.\n',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'result',
                  'msg',
                  'ignored_parameters_unsupported',
                  'server_timestamp',
                  'presence',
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
        })().annotate({
          jsonSchemaExamples: [
            {
              msg: '',
              server_timestamp: 1656958540.123,
              presence: {
                active_timestamp: 1656958520,
                idle_timestamp: 1656958530,
                website: { status: 'active', timestamp: 1656958520 },
                aggregated: { status: 'active', timestamp: 1656958520 },
              },
              result: 'success',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              avatar_url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "URL for the requesting user's avatar.\n\n**Changes**: New in Zulip 2.1.0.\n",
                  jsonSchemaExamples: ['x'],
                }),
              ),
              avatar_version: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Version for the requesting user's avatar. Used for cache-busting requests\nfor the user's avatar. Clients generally shouldn't need to use this;\nmost avatar URLs sent by Zulip will already end with `?v={avatar_version}`.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
                  jsonSchemaExamples: [1],
                }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Zulip API email of the requesting user.\n',
                  jsonSchemaExamples: ['iago@zulip.com'],
                }),
              ),
              full_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Full name of the requesting user.\n',
                  jsonSchemaExamples: ['Iago'],
                }),
              ),
              is_admin: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean indicating if the requesting user is an admin.\n',
                  jsonSchemaExamples: [true],
                }),
              ),
              is_owner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'A boolean indicating if the requesting user is\nan organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8).\n',
                  jsonSchemaExamples: [false],
                }),
              ),
              role: Schema.optionalKey(
                Schema.Literals([100, 200, 300, 400, 600]).annotate({
                  description:
                    '[Organization-level role](/api/roles-and-permissions) of\nthe requesting user.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
                }),
              ),
              is_guest: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'A boolean indicating if the requesting user is a guest.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
                  jsonSchemaExamples: [false],
                }),
              ),
              is_bot: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean indicating if the requesting user is a bot.\n',
                  jsonSchemaExamples: [false],
                }),
              ),
              is_active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'A boolean specifying whether the requesting user account\nhas been deactivated.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
                  jsonSchemaExamples: [true],
                }),
              ),
              timezone: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The IANA identifier of the requesting user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
                  jsonSchemaExamples: [''],
                }),
              ),
              date_joined: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The time when the user joined. For users imported from other\napplications and users created via the API, this is set to the\naccount creation time until the user logs in for the first time,\nafter which it is updated to that login time.\n\nFor imported users, clients can use the `is_imported_stub` flag\nto determine how to display this field: when `is_imported_stub`\nis `true`, the user has not yet logged in and this value is the\naccount creation time during import; when `is_imported_stub` is\n`false`, this value reflects when the user first logged in.\n\n**Changes**: Starting with Zulip 12.0 (feature level 475),\nthis field is updated when an imported stub user or a user created\nvia the API logs in for the first time.\n\nNew in Zulip 3.0 (feature level 10).\n',
                  jsonSchemaExamples: ['2019-10-20T07:50:53.728864+00:00'],
                }),
              ),
              max_message_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The integer ID of the last message received by the requesting\nuser\'s account.\n\n**Deprecated**. We plan to remove this in favor of recommending\nusing `GET /messages` with `"anchor": "newest"`.\n',
                  jsonSchemaExamples: [30],
                  jsonSchemaDeprecated: true,
                }),
              ),
              user_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: "The user's ID.\n",
                  jsonSchemaExamples: [1],
                }),
              ),
              delivery_email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The requesting user's real email address.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this field was\npresent only when `email_address_visibility` was restricted and the\nrequesting user had permission to access realm users' emails. As of\nthis feature level, this field is always present.\n",
                }),
              ),
              is_imported_stub: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Indicates whether this user object is a stub account imported from\nanother chat system. Stub accounts are used to represent the senders\nfor imported messages. Stub accounts can be converted to regular Zulip\naccounts when the user starts using Zulip, preserving that imported\nuser's message history.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n",
                  jsonSchemaExamples: [false],
                }),
              ),
              profile_data: Schema.optionalKey(ProfileDataSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'result',
                    'msg',
                    'ignored_parameters_unsupported',
                    'avatar_url',
                    'avatar_version',
                    'email',
                    'full_name',
                    'is_admin',
                    'is_owner',
                    'role',
                    'is_guest',
                    'is_bot',
                    'is_active',
                    'timezone',
                    'date_joined',
                    'max_message_id',
                    'user_id',
                    'delivery_email',
                    'is_imported_stub',
                    'profile_data',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  avatar_url:
                    'https://secure.gravatar.com/avatar/af4f06322c177ef4e1e9b2c424986b54?d=identicon&version=1',
                  avatar_version: 1,
                  email: 'iago@zulip.com',
                  delivery_email: 'iago@zulip.com',
                  full_name: 'Iago',
                  is_admin: true,
                  is_owner: false,
                  role: 200,
                  is_guest: false,
                  is_bot: false,
                  is_active: true,
                  timezone: '',
                  date_joined: '2019-10-20T07:50:53.728864+00:00',
                  max_message_id: 30,
                  msg: '',
                  result: 'success',
                  user_id: 5,
                  is_imported_stub: false,
                  profile_data: {
                    '1': { value: '+1-234-567-8901', rendered_value: '<p>+1-234-567-8901</p>' },
                    '2': {
                      rendered_value: '<p>Betrayer of Othello.</p>',
                      value: 'Betrayer of Othello.',
                    },
                    '3': { value: 'Apples', rendered_value: '<p>Apples</p>' },
                    '4': { value: 'emacs' },
                    '5': { value: '2000-01-01' },
                    '6': { value: 'https://zulip.readthedocs.io/en/latest/' },
                    '7': { value: '[10]' },
                    '8': { value: 'zulip' },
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
  deleteUsersMe: t.procedure.output(Schema.toStandardSchemaV1(JsonSuccessSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeApiKeyRegenerate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              api_key: Schema.String.annotate({ description: 'The new API key for the user.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'api_key'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [{ result: 'success', msg: '', api_key: 'a1b2c3d4e5f6g7h8i9j0' }],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeAlertWords: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              alert_words: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'alert_words'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                { result: 'success', msg: '', alert_words: ['natural', 'illustrious'] },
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
  postUsersMeAlertWords: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              alert_words: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'alert_words'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  result: 'success',
                  msg: '',
                  alert_words: ['foo', 'bar', 'natural', 'illustrious'],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeAlertWords: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              alert_words: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'alert_words'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                { result: 'success', msg: '', alert_words: ['bar', 'natural', 'illustrious'] },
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMePresence: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.Unknown,
              msg: Schema.Unknown,
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              presence_last_update_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The identifier for the latest user presence data returned in\nthe `presences` data of the response.\n\nIf a value was passed for `last_update_id`, then this is\nguaranteed to be equal to or greater than that value. If it\nis the same value, then that indicates to the client that\nthere were no updates to previously received user presence\ndata.\n\nThe client should then pass this value as the `last_update_id`\nparameter when it next queries this endpoint, in order to only\nreceive new user presence data and avoid redundantly fetching\nalready known information.\n\nThis will be `-1` if no value was passed for\n[`last_update_id`](#parameter-last_update_id) and no user\npresence data was returned by the server. This can happen, for\nexample, if an organization has disabled presence.\n\n**Changes**: New in Zulip 9.0 (feature level 263).\n',
                }),
              ),
              server_timestamp: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Only present if `ping_only` is `false`.\n\nThe time when the server fetched the `presences` data included\nin the response.\n',
                }),
              ),
              presences: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    ModernPresenceFormatSchema,
                    Schema.Record(Schema.String, LegacyPresenceFormatSchema).annotate({
                      description:
                        '`{user_email}`: Presence data (legacy format) for the user with\nthe specified Zulip API email.\n',
                    }),
                  ]).annotate({
                    description:
                      'Will be one of these two formats (modern or legacy) for user\npresence data:\n',
                  }),
                ).annotate({
                  description:
                    'Only present if `ping_only` is `false`.\n\nA dictionary where each entry describes the presence details\nof a user in the Zulip organization. Entries can be in either\nthe modern presence format or the legacy presence format.\n\nThese entries will be the modern presence format when the\n`last_updated_id` parameter is passed, or when the deprecated\n`slim_presence` parameter is `true`.\n\nIf the deprecated `slim_presence` parameter is `false` and the\n`last_updated_id` parameter is omitted, the entries will be in\nthe legacy presence API format.\n\n**Note**: The legacy presence format should only be used when\ninteracting with old servers. It will be removed as soon as\ndoing so is practical.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'result',
                  'msg',
                  'ignored_parameters_unsupported',
                  'presence_last_update_id',
                  'server_timestamp',
                  'presences',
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
  deleteUsersMeProfileData: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeProfileData: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeStatus: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeStreamIdTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream_id: Schema.Number.check(Schema.isInt()),
          allow_empty_topic_name: Schema.Boolean.pipe(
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
              topics: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      max_id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The message ID of the last message sent to this topic.\n',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The name of the topic.\n' }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['max_id', 'name'].includes(key)),
                    ),
                  ),
                ).annotate({
                  description:
                    'An array of objects with information about user-accessible\ntopics in the specified channel, sorted by recency (i.e.,\nthe topic with the most recent message is ordered first).\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'topics'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  msg: '',
                  result: 'success',
                  topics: [
                    { max_id: 26, name: 'Denmark3' },
                    { max_id: 23, name: 'Denmark1' },
                    { max_id: 6, name: 'Denmark2' },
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
  getUsersMeSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_subscribers: Schema.Literals(['true', 'false', 'partial']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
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
              subscriptions: Schema.Array(SubscriptionSchema).annotate({
                description:
                  'A list of dictionaries where each dictionary contains\ninformation about one of the subscribed channels.\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'subscriptions'].includes(
                    key,
                  ),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  msg: '',
                  result: 'success',
                  subscriptions: [
                    {
                      audible_notifications: true,
                      color: '#e79ab5',
                      creator_id: null,
                      description: 'A Scandinavian country',
                      desktop_notifications: true,
                      is_archived: false,
                      is_muted: false,
                      invite_only: false,
                      name: 'Denmark',
                      pin_to_top: false,
                      web_left_sidebar_topics_order: 0,
                      push_notifications: false,
                      stream_id: 1,
                      subscribers: [7, 10, 11, 12, 14],
                    },
                    {
                      audible_notifications: true,
                      color: '#e79ab5',
                      creator_id: 8,
                      description: 'Located in the United Kingdom',
                      desktop_notifications: true,
                      is_archived: false,
                      is_muted: false,
                      invite_only: false,
                      name: 'Scotland',
                      pin_to_top: false,
                      web_left_sidebar_topics_order: 0,
                      push_notifications: false,
                      stream_id: 3,
                      subscribers: [7, 11, 12, 14],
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
  postUsersMeSubscriptions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              subscribed: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Array(Schema.String).annotate({
                    description:
                      '`{id}`: List of the names of the channels that were subscribed\nto as a result of the query.\n',
                  }),
                ).annotate({
                  description:
                    'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that user was subscribed\nto as a result of the request.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user ID.\n',
                }),
              ),
              already_subscribed: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Array(Schema.String).annotate({
                    description:
                      '`{id}`: List of the names of the channels that the user is\nalready subscribed to.\n',
                  }),
                ).annotate({
                  description:
                    'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that where the user was\nnot added as a subscriber in this request, because they were\nalready a subscriber.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user IDs.\n',
                }),
              ),
              unauthorized: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of names of channels that the requesting user/bot was not\nauthorized to subscribe to. Only present if `"authorization_errors_fatal": false`.\n',
                }),
              ),
              new_subscription_messages_sent: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Only present if the parameter `send_new_subscription_messages`\nin the request was `true`.\n\nWhether Notification Bot DMs in fact sent to the added\nsubscribers as requested by the `send_new_subscription_messages`\nparameter. Clients may find this value useful to communicate\nwith users about the effect of this request.\n\n**Changes**: New in Zulip 11.0 (feature level 397).\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'result',
                    'msg',
                    'ignored_parameters_unsupported',
                    'subscribed',
                    'already_subscribed',
                    'unauthorized',
                    'new_subscription_messages_sent',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  already_subscribed: { '1': ['testing-help'] },
                  msg: '',
                  result: 'success',
                  subscribed: { '2': ['testing-help'] },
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeSubscriptions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              not_removed: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "A list of the names of channels that the user is already unsubscribed\nfrom, and hence doesn't need to be unsubscribed.\n",
                }),
              ),
              removed: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of the names of channels which were unsubscribed from as a result\nof the query.\n',
                }),
              ),
              messages_sent_to_removed_subscribers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Only present if the parameter `send_messages_to_removed_subscribers`\nin the request was `true`.\n\nWhether Notification Bot DMs were in fact sent to the removed\nsubscribers as requested by the\n`send_messages_to_removed_subscribers` parameter. Clients may\nfind this value useful to communicate with users about the\neffect of this request.\n\n**Changes**: New in Zulip 13.0 (feature level 515).\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'result',
                    'msg',
                    'ignored_parameters_unsupported',
                    'not_removed',
                    'removed',
                    'messages_sent_to_removed_subscribers',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  messages_sent_to_removed_subscribers: true,
                  msg: '',
                  not_removed: [],
                  removed: ['testing-help'],
                  result: 'success',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeSubscriptionsMutedTopics: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeMutedUsersMutedUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ muted_user_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeMutedUsersMutedUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ muted_user_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeApnsDeviceToken: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeApnsDeviceToken: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeAndroidGcmRegId: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeAndroidGcmRegId: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSubscriptionsStreamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.check(Schema.isInt()),
          stream_id: Schema.Number.check(Schema.isInt()),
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
              is_subscribed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the user is subscribed to the channel.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'is_subscribed'].includes(
                    key,
                  ),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [{ msg: '', result: 'success', is_subscribed: false }],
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
  getUsersUserIdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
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
              subscribed_channel_ids: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    "IDs of the channels that the target user is subscribed to\n(limited by the acting user's permissions to view subscribers).\n",
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'result',
                    'msg',
                    'ignored_parameters_unsupported',
                    'subscribed_channel_ids',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                { msg: '', result: 'success', subscribed_channel_ids: [3, 5, 10] },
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
  postUsersMeAvatar: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              avatar_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The URL of the current user's new profile picture.\n",
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['result', 'msg', 'avatar_url'].includes(key)),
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
        })().annotate({
          jsonSchemaExamples: [
            {
              avatar_url: '/user_avatars/2/c4ce28dde2d44a08b2a72cb371fe78d99cffd7c4.png',
              msg: '',
              result: 'success',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeAvatar: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              avatar_url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The URL of the current user's profile picture, which\nnow uses the organization's default style for profile\npictures. Its format depends on whether that style is\nthe default abstract design or Gravatar.\n",
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['result', 'msg', 'avatar_url'].includes(key)),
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
        })().annotate({
          jsonSchemaExamples: [
            {
              avatar_url: '/user_avatars/2/3a7bd3e2360a3d29eea436fcfb7e44c735d117c4.png',
              msg: '',
              result: 'success',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSubscriptionsProperties: t.procedure
    .output(Schema.toStandardSchemaV1(IgnoredParametersSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeSubscriptionsStreamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ stream_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          client_gravatar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_custom_profile_fields: Schema.Boolean.pipe(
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
              user: Schema.optionalKey(UserSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'user'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  msg: '',
                  result: 'success',
                  user: {
                    date_joined: '2019-10-20T07:50:53.729659+00:00',
                    full_name: 'King Hamlet',
                    is_guest: false,
                    profile_data: {
                      '1': {
                        value: '+0-11-23-456-7890',
                        rendered_value: '<p>+0-11-23-456-7890</p>',
                      },
                      '2': {
                        value: 'I am:\n* The prince of Denmark\n* Nephew to the usurping Claudius',
                        rendered_value:
                          '<p>I am:</p>\n<ul>\n<li>The prince of Denmark</li>\n<li>Nephew to the usurping Claudius</li>\n</ul>',
                      },
                      '3': { rendered_value: '<p>Dark chocolate</p>', value: 'Dark chocolate' },
                      '4': { value: '0' },
                      '5': { value: '1900-01-01' },
                      '6': { value: 'https://blog.zulig.org' },
                      '7': { value: '[11]' },
                      '8': { value: 'zulipbot' },
                    },
                    user_id: 10,
                    is_bot: false,
                    bot_type: null,
                    timezone: '',
                    is_admin: false,
                    is_owner: false,
                    role: 400,
                    avatar_url:
                      'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                    is_active: true,
                    email: 'hamlet@zulip.com',
                    delivery_email: null,
                    is_imported_stub: false,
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
  patchUsersEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.check(Schema.isInt()),
          client_gravatar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_custom_profile_fields: Schema.Boolean.pipe(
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
              user: Schema.optionalKey(UserSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'user'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  msg: '',
                  result: 'success',
                  user: {
                    date_joined: '2019-10-20T07:50:53.729659+00:00',
                    full_name: 'King Hamlet',
                    is_guest: false,
                    profile_data: {
                      '1': {
                        value: '+0-11-23-456-7890',
                        rendered_value: '<p>+0-11-23-456-7890</p>',
                      },
                      '2': {
                        value: 'I am:\n* The prince of Denmark\n* Nephew to the usurping Claudius',
                        rendered_value:
                          '<p>I am:</p>\n<ul>\n<li>The prince of Denmark</li>\n<li>Nephew to the usurping Claudius</li>\n</ul>',
                      },
                      '3': { rendered_value: '<p>Dark chocolate</p>', value: 'Dark chocolate' },
                      '4': { value: '0' },
                      '5': { value: '1900-01-01' },
                      '6': { value: 'https://blog.zulig.org' },
                      '7': { value: '[11]' },
                      '8': { value: 'zulipbot' },
                    },
                    user_id: 10,
                    is_bot: false,
                    bot_type: null,
                    timezone: '',
                    is_admin: false,
                    is_owner: false,
                    role: 400,
                    avatar_url:
                      'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                    is_active: true,
                    email: 'hamlet@zulip.com',
                    delivery_email: null,
                    is_imported_stub: false,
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
  deleteUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
