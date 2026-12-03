import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        client_gravatar: v.optional(v.boolean(), true),
        include_custom_profile_fields: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              members: v.pipe(
                v.array(UserSchema),
                v.description(
                  'A list of `user` objects, each containing details about a user in the\norganization.\n',
                ),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              user_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The ID assigned to the newly created user.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
                ),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', user_id: 25 }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdReactivate: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdStatus: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              status: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    "The status set by the user. Note that, if the user doesn't have a status\ncurrently set, then the returned dictionary will be empty as none of the\nkeys listed below will be present.\n",
                  ),
                ),
                UserStatusSchema,
              ]),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdStatus: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOrEmailPresence: t.procedure
    .input(v.object({ user_id_or_email: v.string() }))
    .output(
      v.pipe(
        v.intersect([
          JsonSuccessBaseSchema,
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              server_timestamp: v.pipe(
                v.number(),
                v.description(
                  'The time when the server fetched the `presence` data\nincluded in the response. Matches the similar field\nin other presence responses.\n\n**Changes**: New in Zulip 12.0 (feature level 497).\n',
                ),
              ),
              presence: v.pipe(
                v.strictObject({
                  active_timestamp: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The UNIX timestamp of the last time a client connected\nto Zulip reported that the user was actually present.\n',
                      ),
                    ),
                  ),
                  idle_timestamp: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The UNIX timestamp of the last time the user had a\nclient connected to Zulip, including idle clients.\n',
                      ),
                    ),
                  ),
                  website: v.pipe(
                    v.partial(
                      v.strictObject({
                        status: v.pipe(
                          v.picklist(['idle', 'active']),
                          v.description(
                            'The status of the user. Will be either `"idle"` or\n`"active"`.\n',
                          ),
                        ),
                        timestamp: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Presence details for the user in the legacy format.\nStarting with Zulip 7.0 (feature level 178), the\n`website` and `aggregated` dictionaries always contain\nidentical data, since the server no longer stores which\nclient submitted presence updates.\n',
                    ),
                  ),
                  aggregated: v.pipe(
                    v.partial(
                      v.strictObject({
                        status: v.pipe(
                          v.picklist(['idle', 'active', 'offline']),
                          v.description(
                            'The status of the user. Will be either `"idle"`,\n`"active"`, or `"offline"`.\n',
                          ),
                        ),
                        timestamp: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Presence details for the user in the legacy format.\nUnlike `website`, the `status` will be `"offline"` if\nthe most recent presence update is older than the\nserver\'s offline threshold.\n',
                    ),
                  ),
                }),
                v.description(
                  'An object containing the presence details for the user.\n\nThe object contains both the modern format fields\n(`active_timestamp` and `idle_timestamp`) and the legacy\nformat fields (`website` and `aggregated` dictionaries,\nwhich contain a timestamp and a status string). New\nintegrations should use the modern fields; the legacy\nfields are retained for backwards compatibility.\n\n**Changes**: In Zulip 12.0 (feature level 497),\nthe `website` and `aggregated` legacy dictionaries were\nrestored alongside the modern fields, for backwards\ncompatibility with integrations written against earlier\nversions of the API.\n\nIn Zulip 12.0 (feature level 487), the `active_timestamp`\nand `idle_timestamp` fields were added to this object, and\nthe `website` and `aggregated` dictionaries were\ntemporarily removed.\n',
                ),
              ),
            }),
          ),
        ]),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              avatar_url: v.pipe(
                v.string(),
                v.description(
                  "URL for the requesting user's avatar.\n\n**Changes**: New in Zulip 2.1.0.\n",
                ),
                v.metadata({ examples: ['x'] }),
              ),
              avatar_version: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Version for the requesting user's avatar. Used for cache-busting requests\nfor the user's avatar. Clients generally shouldn't need to use this;\nmost avatar URLs sent by Zulip will already end with `?v={avatar_version}`.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
                ),
                v.metadata({ examples: [1] }),
              ),
              email: v.pipe(
                v.string(),
                v.description('Zulip API email of the requesting user.\n'),
                v.metadata({ examples: ['iago@zulip.com'] }),
              ),
              full_name: v.pipe(
                v.string(),
                v.description('Full name of the requesting user.\n'),
                v.metadata({ examples: ['Iago'] }),
              ),
              is_admin: v.pipe(
                v.boolean(),
                v.description('A boolean indicating if the requesting user is an admin.\n'),
                v.metadata({ examples: [true] }),
              ),
              is_owner: v.pipe(
                v.boolean(),
                v.description(
                  'A boolean indicating if the requesting user is\nan organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8).\n',
                ),
                v.metadata({ examples: [false] }),
              ),
              role: v.pipe(
                v.union([
                  v.literal(100),
                  v.literal(200),
                  v.literal(300),
                  v.literal(400),
                  v.literal(600),
                ]),
                v.description(
                  '[Organization-level role](/api/roles-and-permissions) of\nthe requesting user.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
                ),
              ),
              is_guest: v.pipe(
                v.boolean(),
                v.description(
                  'A boolean indicating if the requesting user is a guest.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
                ),
                v.metadata({ examples: [false] }),
              ),
              is_bot: v.pipe(
                v.boolean(),
                v.description('A boolean indicating if the requesting user is a bot.\n'),
                v.metadata({ examples: [false] }),
              ),
              is_active: v.pipe(
                v.boolean(),
                v.description(
                  'A boolean specifying whether the requesting user account\nhas been deactivated.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
                ),
                v.metadata({ examples: [true] }),
              ),
              timezone: v.pipe(
                v.string(),
                v.description(
                  "The IANA identifier of the requesting user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
                ),
                v.metadata({ examples: [''] }),
              ),
              date_joined: v.pipe(
                v.string(),
                v.description(
                  'The time when the user joined. For users imported from other\napplications and users created via the API, this is set to the\naccount creation time until the user logs in for the first time,\nafter which it is updated to that login time.\n\nFor imported users, clients can use the `is_imported_stub` flag\nto determine how to display this field: when `is_imported_stub`\nis `true`, the user has not yet logged in and this value is the\naccount creation time during import; when `is_imported_stub` is\n`false`, this value reflects when the user first logged in.\n\n**Changes**: Starting with Zulip 12.0 (feature level 475),\nthis field is updated when an imported stub user or a user created\nvia the API logs in for the first time.\n\nNew in Zulip 3.0 (feature level 10).\n',
                ),
                v.metadata({ examples: ['2019-10-20T07:50:53.728864+00:00'] }),
              ),
              max_message_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The integer ID of the last message received by the requesting\nuser\'s account.\n\n**Deprecated**. We plan to remove this in favor of recommending\nusing `GET /messages` with `"anchor": "newest"`.\n',
                ),
                v.metadata({ examples: [30], deprecated: true }),
              ),
              user_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("The user's ID.\n"),
                v.metadata({ examples: [1] }),
              ),
              delivery_email: v.pipe(
                v.string(),
                v.description(
                  "The requesting user's real email address.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this field was\npresent only when `email_address_visibility` was restricted and the\nrequesting user had permission to access realm users' emails. As of\nthis feature level, this field is always present.\n",
                ),
              ),
              is_imported_stub: v.pipe(
                v.boolean(),
                v.description(
                  "Indicates whether this user object is a stub account imported from\nanother chat system. Stub accounts are used to represent the senders\nfor imported messages. Stub accounts can be converted to regular Zulip\naccounts when the user starts using Zulip, preserving that imported\nuser's message history.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n",
                ),
                v.metadata({ examples: [false] }),
              ),
              profile_data: ProfileDataSchema,
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMe: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeApiKeyRegenerate: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            ignored_parameters_unsupported: v.optional(v.any()),
            api_key: v.pipe(v.string(), v.description('The new API key for the user.')),
          }),
          v.metadata({
            examples: [{ result: 'success', msg: '', api_key: 'a1b2c3d4e5f6g7h8i9j0' }],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeAlertWords: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              alert_words: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [{ result: 'success', msg: '', alert_words: ['natural', 'illustrious'] }],
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeAlertWords: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              alert_words: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              { result: 'success', msg: '', alert_words: ['foo', 'bar', 'natural', 'illustrious'] },
            ],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeAlertWords: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              alert_words: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              { result: 'success', msg: '', alert_words: ['bar', 'natural', 'illustrious'] },
            ],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMePresence: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.strictObject({
          result: v.any(),
          msg: v.any(),
          ignored_parameters_unsupported: v.optional(v.any()),
          presence_last_update_id: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The identifier for the latest user presence data returned in\nthe `presences` data of the response.\n\nIf a value was passed for `last_update_id`, then this is\nguaranteed to be equal to or greater than that value. If it\nis the same value, then that indicates to the client that\nthere were no updates to previously received user presence\ndata.\n\nThe client should then pass this value as the `last_update_id`\nparameter when it next queries this endpoint, in order to only\nreceive new user presence data and avoid redundantly fetching\nalready known information.\n\nThis will be `-1` if no value was passed for\n[`last_update_id`](#parameter-last_update_id) and no user\npresence data was returned by the server. This can happen, for\nexample, if an organization has disabled presence.\n\n**Changes**: New in Zulip 9.0 (feature level 263).\n',
              ),
            ),
          ),
          server_timestamp: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Only present if `ping_only` is `false`.\n\nThe time when the server fetched the `presences` data included\nin the response.\n',
              ),
            ),
          ),
          presences: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.union([
                    ModernPresenceFormatSchema,
                    v.pipe(
                      v.record(v.string(), LegacyPresenceFormatSchema),
                      v.description(
                        '`{user_email}`: Presence data (legacy format) for the user with\nthe specified Zulip API email.\n',
                      ),
                    ),
                  ]),
                  v.description(
                    'Will be one of these two formats (modern or legacy) for user\npresence data:\n',
                  ),
                ),
              ),
              v.description(
                'Only present if `ping_only` is `false`.\n\nA dictionary where each entry describes the presence details\nof a user in the Zulip organization. Entries can be in either\nthe modern presence format or the legacy presence format.\n\nThese entries will be the modern presence format when the\n`last_updated_id` parameter is passed, or when the deprecated\n`slim_presence` parameter is `true`.\n\nIf the deprecated `slim_presence` parameter is `false` and the\n`last_updated_id` parameter is omitted, the entries will be in\nthe legacy presence API format.\n\n**Note**: The legacy presence format should only be used when\ninteracting with old servers. It will be removed as soon as\ndoing so is practical.\n',
              ),
            ),
          ),
        }),
      ]),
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
      v.object({
        stream_id: v.pipe(v.number(), v.integer()),
        allow_empty_topic_name: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              topics: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      max_id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The message ID of the last message sent to this topic.\n'),
                      ),
                      name: v.pipe(v.string(), v.description('The name of the topic.\n')),
                    }),
                  ),
                ),
                v.description(
                  'An array of objects with information about user-accessible\ntopics in the specified channel, sorted by recency (i.e.,\nthe topic with the most recent message is ordered first).\n',
                ),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSubscriptions: t.procedure
    .input(
      v.object({
        include_subscribers: v.optional(v.picklist(['true', 'false', 'partial']), 'false'),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            ignored_parameters_unsupported: v.optional(v.any()),
            subscriptions: v.pipe(
              v.array(SubscriptionSchema),
              v.description(
                'A list of dictionaries where each dictionary contains\ninformation about one of the subscribed channels.\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
              ),
            ),
          }),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSubscriptions: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              subscribed: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      '`{id}`: List of the names of the channels that were subscribed\nto as a result of the query.\n',
                    ),
                  ),
                ),
                v.description(
                  'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that user was subscribed\nto as a result of the request.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user ID.\n',
                ),
              ),
              already_subscribed: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      '`{id}`: List of the names of the channels that the user is\nalready subscribed to.\n',
                    ),
                  ),
                ),
                v.description(
                  'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that where the user was\nnot added as a subscriber in this request, because they were\nalready a subscriber.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user IDs.\n',
                ),
              ),
              unauthorized: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of names of channels that the requesting user/bot was not\nauthorized to subscribe to. Only present if `"authorization_errors_fatal": false`.\n',
                ),
              ),
              new_subscription_messages_sent: v.pipe(
                v.boolean(),
                v.description(
                  'Only present if the parameter `send_new_subscription_messages`\nin the request was `true`.\n\nWhether Notification Bot DMs in fact sent to the added\nsubscribers as requested by the `send_new_subscription_messages`\nparameter. Clients may find this value useful to communicate\nwith users about the effect of this request.\n\n**Changes**: New in Zulip 11.0 (feature level 397).\n',
                ),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeSubscriptions: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              not_removed: v.pipe(
                v.array(v.string()),
                v.description(
                  "A list of the names of channels that the user is already unsubscribed\nfrom, and hence doesn't need to be unsubscribed.\n",
                ),
              ),
              removed: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of the names of channels which were unsubscribed from as a result\nof the query.\n',
                ),
              ),
              messages_sent_to_removed_subscribers: v.pipe(
                v.boolean(),
                v.description(
                  'Only present if the parameter `send_messages_to_removed_subscribers`\nin the request was `true`.\n\nWhether Notification Bot DMs were in fact sent to the removed\nsubscribers as requested by the\n`send_messages_to_removed_subscribers` parameter. Clients may\nfind this value useful to communicate with users about the\neffect of this request.\n\n**Changes**: New in Zulip 13.0 (feature level 515).\n',
                ),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeSubscriptionsMutedTopics: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeMutedUsersMutedUserId: t.procedure
    .input(v.object({ muted_user_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeMutedUsersMutedUserId: t.procedure
    .input(v.object({ muted_user_id: v.pipe(v.number(), v.integer()) }))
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
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        stream_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              is_subscribed: v.pipe(
                v.boolean(),
                v.description('Whether the user is subscribed to the channel.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', is_subscribed: false }] }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannels: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              subscribed_channel_ids: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "IDs of the channels that the target user is subscribed to\n(limited by the acting user's permissions to view subscribers).\n",
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [{ msg: '', result: 'success', subscribed_channel_ids: [3, 5, 10] }],
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeAvatar: t.procedure
    .output(
      v.pipe(
        v.intersect([
          JsonSuccessBaseSchema,
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              avatar_url: v.pipe(
                v.string(),
                v.description("The URL of the current user's new profile picture.\n"),
              ),
            }),
          ),
        ]),
        v.metadata({
          examples: [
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
      v.pipe(
        v.intersect([
          JsonSuccessBaseSchema,
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              avatar_url: v.pipe(
                v.string(),
                v.description(
                  "The URL of the current user's profile picture, which\nnow uses the organization's default style for profile\npictures. Its format depends on whether that style is\nthe default abstract design or Gravatar.\n",
                ),
              ),
            }),
          ),
        ]),
        v.metadata({
          examples: [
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
    .output(IgnoredParametersSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeSubscriptionsStreamId: t.procedure
    .input(v.object({ stream_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersEmail: t.procedure
    .input(
      v.object({
        email: v.string(),
        client_gravatar: v.optional(v.boolean(), true),
        include_custom_profile_fields: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              user: UserSchema,
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        client_gravatar: v.optional(v.boolean(), true),
        include_custom_profile_fields: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              user: UserSchema,
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
