import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        client_gravatar: z.boolean().default(true).exactOptional(),
        include_custom_profile_fields: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            members: z
              .array(UserSchema)
              .meta({
                description:
                  'A list of `user` objects, each containing details about a user in the\norganization.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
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
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            user_id: z
              .int()
              .meta({
                description:
                  'The ID assigned to the newly created user.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
              })
              .exactOptional(),
          })
          .meta({ examples: [{ msg: '', result: 'success', user_id: 25 }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdReactivate: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdStatus: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            status: z
              .intersection(
                z
                  .any()
                  .meta({
                    description:
                      "The status set by the user. Note that, if the user doesn't have a status\ncurrently set, then the returned dictionary will be empty as none of the\nkeys listed below will be present.\n",
                  }),
                UserStatusSchema,
              )
              .exactOptional(),
          })
          .meta({
            examples: [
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
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdStatus: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOrEmailPresence: t.procedure
    .input(z.object({ user_id_or_email: z.string() }))
    .output(
      z
        .intersection(
          JsonSuccessBaseSchema,
          z.strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            server_timestamp: z
              .number()
              .meta({
                description:
                  'The time when the server fetched the `presence` data\nincluded in the response. Matches the similar field\nin other presence responses.\n\n**Changes**: New in Zulip 12.0 (feature level 497).\n',
              })
              .exactOptional(),
            presence: z
              .strictObject({
                active_timestamp: z
                  .int()
                  .meta({
                    description:
                      'The UNIX timestamp of the last time a client connected\nto Zulip reported that the user was actually present.\n',
                  })
                  .exactOptional(),
                idle_timestamp: z
                  .int()
                  .meta({
                    description:
                      'The UNIX timestamp of the last time the user had a\nclient connected to Zulip, including idle clients.\n',
                  })
                  .exactOptional(),
                website: z
                  .strictObject({
                    status: z
                      .enum(['idle', 'active'])
                      .meta({
                        description:
                          'The status of the user. Will be either `"idle"` or\n`"active"`.\n',
                      })
                      .exactOptional(),
                    timestamp: z
                      .int()
                      .meta({
                        description:
                          "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Presence details for the user in the legacy format.\nStarting with Zulip 7.0 (feature level 178), the\n`website` and `aggregated` dictionaries always contain\nidentical data, since the server no longer stores which\nclient submitted presence updates.\n',
                  }),
                aggregated: z
                  .strictObject({
                    status: z
                      .enum(['idle', 'active', 'offline'])
                      .meta({
                        description:
                          'The status of the user. Will be either `"idle"`,\n`"active"`, or `"offline"`.\n',
                      })
                      .exactOptional(),
                    timestamp: z
                      .int()
                      .meta({
                        description:
                          "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Presence details for the user in the legacy format.\nUnlike `website`, the `status` will be `"offline"` if\nthe most recent presence update is older than the\nserver\'s offline threshold.\n',
                  }),
              })
              .meta({
                description:
                  'An object containing the presence details for the user.\n\nThe object contains both the modern format fields\n(`active_timestamp` and `idle_timestamp`) and the legacy\nformat fields (`website` and `aggregated` dictionaries,\nwhich contain a timestamp and a status string). New\nintegrations should use the modern fields; the legacy\nfields are retained for backwards compatibility.\n\n**Changes**: In Zulip 12.0 (feature level 497),\nthe `website` and `aggregated` legacy dictionaries were\nrestored alongside the modern fields, for backwards\ncompatibility with integrations written against earlier\nversions of the API.\n\nIn Zulip 12.0 (feature level 487), the `active_timestamp`\nand `idle_timestamp` fields were added to this object, and\nthe `website` and `aggregated` dictionaries were\ntemporarily removed.\n',
              })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            avatar_url: z
              .string()
              .meta({
                description:
                  "URL for the requesting user's avatar.\n\n**Changes**: New in Zulip 2.1.0.\n",
                examples: ['x'],
              })
              .exactOptional(),
            avatar_version: z
              .int()
              .meta({
                description:
                  "Version for the requesting user's avatar. Used for cache-busting requests\nfor the user's avatar. Clients generally shouldn't need to use this;\nmost avatar URLs sent by Zulip will already end with `?v={avatar_version}`.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
                examples: [1],
              })
              .exactOptional(),
            email: z
              .string()
              .meta({
                description: 'Zulip API email of the requesting user.\n',
                examples: ['iago@zulip.com'],
              })
              .exactOptional(),
            full_name: z
              .string()
              .meta({ description: 'Full name of the requesting user.\n', examples: ['Iago'] })
              .exactOptional(),
            is_admin: z
              .boolean()
              .meta({
                description: 'A boolean indicating if the requesting user is an admin.\n',
                examples: [true],
              })
              .exactOptional(),
            is_owner: z
              .boolean()
              .meta({
                description:
                  'A boolean indicating if the requesting user is\nan organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8).\n',
                examples: [false],
              })
              .exactOptional(),
            role: z
              .union([
                z.literal(100),
                z.literal(200),
                z.literal(300),
                z.literal(400),
                z.literal(600),
              ])
              .meta({
                description:
                  '[Organization-level role](/api/roles-and-permissions) of\nthe requesting user.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
              })
              .exactOptional(),
            is_guest: z
              .boolean()
              .meta({
                description:
                  'A boolean indicating if the requesting user is a guest.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
                examples: [false],
              })
              .exactOptional(),
            is_bot: z
              .boolean()
              .meta({
                description: 'A boolean indicating if the requesting user is a bot.\n',
                examples: [false],
              })
              .exactOptional(),
            is_active: z
              .boolean()
              .meta({
                description:
                  'A boolean specifying whether the requesting user account\nhas been deactivated.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
                examples: [true],
              })
              .exactOptional(),
            timezone: z
              .string()
              .meta({
                description:
                  "The IANA identifier of the requesting user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
                examples: [''],
              })
              .exactOptional(),
            date_joined: z
              .string()
              .meta({
                description:
                  'The time when the user joined. For users imported from other\napplications and users created via the API, this is set to the\naccount creation time until the user logs in for the first time,\nafter which it is updated to that login time.\n\nFor imported users, clients can use the `is_imported_stub` flag\nto determine how to display this field: when `is_imported_stub`\nis `true`, the user has not yet logged in and this value is the\naccount creation time during import; when `is_imported_stub` is\n`false`, this value reflects when the user first logged in.\n\n**Changes**: Starting with Zulip 12.0 (feature level 475),\nthis field is updated when an imported stub user or a user created\nvia the API logs in for the first time.\n\nNew in Zulip 3.0 (feature level 10).\n',
                examples: ['2019-10-20T07:50:53.728864+00:00'],
              })
              .exactOptional(),
            max_message_id: z
              .int()
              .meta({
                description:
                  'The integer ID of the last message received by the requesting\nuser\'s account.\n\n**Deprecated**. We plan to remove this in favor of recommending\nusing `GET /messages` with `"anchor": "newest"`.\n',
                examples: [30],
                deprecated: true,
              })
              .exactOptional(),
            user_id: z
              .int()
              .meta({ description: "The user's ID.\n", examples: [1] })
              .exactOptional(),
            delivery_email: z
              .string()
              .meta({
                description:
                  "The requesting user's real email address.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this field was\npresent only when `email_address_visibility` was restricted and the\nrequesting user had permission to access realm users' emails. As of\nthis feature level, this field is always present.\n",
              })
              .exactOptional(),
            is_imported_stub: z
              .boolean()
              .meta({
                description:
                  "Indicates whether this user object is a stub account imported from\nanother chat system. Stub accounts are used to represent the senders\nfor imported messages. Stub accounts can be converted to regular Zulip\naccounts when the user starts using Zulip, preserving that imported\nuser's message history.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n",
                examples: [false],
              })
              .exactOptional(),
            profile_data: ProfileDataSchema.exactOptional(),
          })
          .meta({
            examples: [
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
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMe: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeApiKeyRegenerate: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            api_key: z.string().meta({ description: 'The new API key for the user.' }),
          })
          .meta({ examples: [{ result: 'success', msg: '', api_key: 'a1b2c3d4e5f6g7h8i9j0' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeAlertWords: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            alert_words: z
              .array(z.string())
              .meta({
                description:
                  'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [{ result: 'success', msg: '', alert_words: ['natural', 'illustrious'] }],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeAlertWords: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            alert_words: z
              .array(z.string())
              .meta({
                description:
                  'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              { result: 'success', msg: '', alert_words: ['foo', 'bar', 'natural', 'illustrious'] },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeAlertWords: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            alert_words: z
              .array(z.string())
              .meta({
                description:
                  'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              { result: 'success', msg: '', alert_words: ['bar', 'natural', 'illustrious'] },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMePresence: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z.strictObject({
          result: z.any(),
          msg: z.any(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          presence_last_update_id: z
            .int()
            .meta({
              description:
                'The identifier for the latest user presence data returned in\nthe `presences` data of the response.\n\nIf a value was passed for `last_update_id`, then this is\nguaranteed to be equal to or greater than that value. If it\nis the same value, then that indicates to the client that\nthere were no updates to previously received user presence\ndata.\n\nThe client should then pass this value as the `last_update_id`\nparameter when it next queries this endpoint, in order to only\nreceive new user presence data and avoid redundantly fetching\nalready known information.\n\nThis will be `-1` if no value was passed for\n[`last_update_id`](#parameter-last_update_id) and no user\npresence data was returned by the server. This can happen, for\nexample, if an organization has disabled presence.\n\n**Changes**: New in Zulip 9.0 (feature level 263).\n',
            })
            .exactOptional(),
          server_timestamp: z
            .number()
            .meta({
              description:
                'Only present if `ping_only` is `false`.\n\nThe time when the server fetched the `presences` data included\nin the response.\n',
            })
            .exactOptional(),
          presences: z
            .record(
              z.string(),
              z
                .xor([
                  ModernPresenceFormatSchema,
                  z
                    .record(z.string(), LegacyPresenceFormatSchema)
                    .meta({
                      description:
                        '`{user_email}`: Presence data (legacy format) for the user with\nthe specified Zulip API email.\n',
                    }),
                ])
                .meta({
                  description:
                    'Will be one of these two formats (modern or legacy) for user\npresence data:\n',
                }),
            )
            .meta({
              description:
                'Only present if `ping_only` is `false`.\n\nA dictionary where each entry describes the presence details\nof a user in the Zulip organization. Entries can be in either\nthe modern presence format or the legacy presence format.\n\nThese entries will be the modern presence format when the\n`last_updated_id` parameter is passed, or when the deprecated\n`slim_presence` parameter is `true`.\n\nIf the deprecated `slim_presence` parameter is `false` and the\n`last_updated_id` parameter is omitted, the entries will be in\nthe legacy presence API format.\n\n**Note**: The legacy presence format should only be used when\ninteracting with old servers. It will be removed as soon as\ndoing so is practical.\n',
            })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeProfileData: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersMeProfileData: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeStatus: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeStreamIdTopics: t.procedure
    .input(
      z.object({
        stream_id: z.int(),
        allow_empty_topic_name: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            topics: z
              .array(
                z.strictObject({
                  max_id: z
                    .int()
                    .meta({
                      description: 'The message ID of the last message sent to this topic.\n',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'The name of the topic.\n' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'An array of objects with information about user-accessible\ntopics in the specified channel, sorted by recency (i.e.,\nthe topic with the most recent message is ordered first).\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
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
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSubscriptions: t.procedure
    .input(
      z.object({
        include_subscribers: z.enum(['true', 'false', 'partial']).default('false').exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            subscriptions: z
              .array(SubscriptionSchema)
              .meta({
                description:
                  'A list of dictionaries where each dictionary contains\ninformation about one of the subscribed channels.\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
              }),
          })
          .meta({
            examples: [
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
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSubscriptions: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            subscribed: z
              .record(
                z.string(),
                z
                  .array(z.string())
                  .meta({
                    description:
                      '`{id}`: List of the names of the channels that were subscribed\nto as a result of the query.\n',
                  }),
              )
              .meta({
                description:
                  'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that user was subscribed\nto as a result of the request.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user ID.\n',
              })
              .exactOptional(),
            already_subscribed: z
              .record(
                z.string(),
                z
                  .array(z.string())
                  .meta({
                    description:
                      '`{id}`: List of the names of the channels that the user is\nalready subscribed to.\n',
                  }),
              )
              .meta({
                description:
                  'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that where the user was\nnot added as a subscriber in this request, because they were\nalready a subscriber.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user IDs.\n',
              })
              .exactOptional(),
            unauthorized: z
              .array(z.string())
              .meta({
                description:
                  'A list of names of channels that the requesting user/bot was not\nauthorized to subscribe to. Only present if `"authorization_errors_fatal": false`.\n',
              })
              .exactOptional(),
            new_subscription_messages_sent: z
              .boolean()
              .meta({
                description:
                  'Only present if the parameter `send_new_subscription_messages`\nin the request was `true`.\n\nWhether Notification Bot DMs in fact sent to the added\nsubscribers as requested by the `send_new_subscription_messages`\nparameter. Clients may find this value useful to communicate\nwith users about the effect of this request.\n\n**Changes**: New in Zulip 11.0 (feature level 397).\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                already_subscribed: { '1': ['testing-help'] },
                msg: '',
                result: 'success',
                subscribed: { '2': ['testing-help'] },
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeSubscriptions: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            not_removed: z
              .array(z.string())
              .meta({
                description:
                  "A list of the names of channels that the user is already unsubscribed\nfrom, and hence doesn't need to be unsubscribed.\n",
              })
              .exactOptional(),
            removed: z
              .array(z.string())
              .meta({
                description:
                  'A list of the names of channels which were unsubscribed from as a result\nof the query.\n',
              })
              .exactOptional(),
            messages_sent_to_removed_subscribers: z
              .boolean()
              .meta({
                description:
                  'Only present if the parameter `send_messages_to_removed_subscribers`\nin the request was `true`.\n\nWhether Notification Bot DMs were in fact sent to the removed\nsubscribers as requested by the\n`send_messages_to_removed_subscribers` parameter. Clients may\nfind this value useful to communicate with users about the\neffect of this request.\n\n**Changes**: New in Zulip 13.0 (feature level 515).\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                messages_sent_to_removed_subscribers: true,
                msg: '',
                not_removed: [],
                removed: ['testing-help'],
                result: 'success',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeSubscriptionsMutedTopics: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeMutedUsersMutedUserId: t.procedure
    .input(z.object({ muted_user_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeMutedUsersMutedUserId: t.procedure
    .input(z.object({ muted_user_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeApnsDeviceToken: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersMeApnsDeviceToken: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeAndroidGcmRegId: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersMeAndroidGcmRegId: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserIdSubscriptionsStreamId: t.procedure
    .input(z.object({ user_id: z.int(), stream_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            is_subscribed: z
              .boolean()
              .meta({ description: 'Whether the user is subscribed to the channel.\n' })
              .exactOptional(),
          })
          .meta({ examples: [{ msg: '', result: 'success', is_subscribed: false }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannels: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            subscribed_channel_ids: z
              .array(z.int())
              .meta({
                description:
                  "IDs of the channels that the target user is subscribed to\n(limited by the acting user's permissions to view subscribers).\n",
              })
              .exactOptional(),
          })
          .meta({ examples: [{ msg: '', result: 'success', subscribed_channel_ids: [3, 5, 10] }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeAvatar: t.procedure
    .output(
      z
        .intersection(
          JsonSuccessBaseSchema,
          z.strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            avatar_url: z
              .string()
              .meta({ description: "The URL of the current user's new profile picture.\n" })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            {
              avatar_url: '/user_avatars/2/c4ce28dde2d44a08b2a72cb371fe78d99cffd7c4.png',
              msg: '',
              result: 'success',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeAvatar: t.procedure
    .output(
      z
        .intersection(
          JsonSuccessBaseSchema,
          z.strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            avatar_url: z
              .string()
              .meta({
                description:
                  "The URL of the current user's profile picture, which\nnow uses the organization's default style for profile\npictures. Its format depends on whether that style is\nthe default abstract design or Gravatar.\n",
              })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            {
              avatar_url: '/user_avatars/2/3a7bd3e2360a3d29eea436fcfb7e44c735d117c4.png',
              msg: '',
              result: 'success',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSubscriptionsProperties: t.procedure
    .output(IgnoredParametersSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeSubscriptionsStreamId: t.procedure
    .input(z.object({ stream_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersEmail: t.procedure
    .input(
      z.object({
        email: z.string(),
        client_gravatar: z.boolean().default(true).exactOptional(),
        include_custom_profile_fields: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            user: UserSchema.exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                user: {
                  date_joined: '2019-10-20T07:50:53.729659+00:00',
                  full_name: 'King Hamlet',
                  is_guest: false,
                  profile_data: {
                    '1': { value: '+0-11-23-456-7890', rendered_value: '<p>+0-11-23-456-7890</p>' },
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
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(
      z.object({
        user_id: z.int(),
        client_gravatar: z.boolean().default(true).exactOptional(),
        include_custom_profile_fields: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            user: UserSchema.exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                user: {
                  date_joined: '2019-10-20T07:50:53.729659+00:00',
                  full_name: 'King Hamlet',
                  is_guest: false,
                  profile_data: {
                    '1': { value: '+0-11-23-456-7890', rendered_value: '<p>+0-11-23-456-7890</p>' },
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
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
