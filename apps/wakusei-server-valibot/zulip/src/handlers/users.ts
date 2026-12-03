import { os } from '@orpc/server'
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

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users'],
    summary: 'Get users',
    description:
      'Retrieve details on users in the organization.\n\nBy default, returns all accessible users in the organization.\nThe `user_ids` query parameter can be used to limit the\nresults to a specific set of user IDs.\n\nOptionally includes values of [custom profile fields](/help/custom-profile-fields).\n\nYou can also [fetch details on a single user](/api/get-user).\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nThis endpoint did not support unauthenticated\naccess in organizations using the [public access\noption](/help/public-access-option) prior to Zulip 11.0\n(feature level 387).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      client_gravatar: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_custom_profile_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      user_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['users'],
    summary: 'Create a user',
    description:
      'Create a new user account via the API.\n\n!!! warn ""\n\n    **Note**: On Zulip Cloud, this feature is available only for\n    organizations on a [Zulip Cloud Standard](https://zulip.com/plans/)\n    or [Zulip Cloud Plus](https://zulip.com/plans/) plan. Administrators\n    can request the required `can_create_users` permission for a bot or\n    user by contacting [Zulip Cloud support][support] with an\n    explanation for why it is needed. Self-hosted installations can\n    toggle `can_create_users` on an account using the `manage.py\n    change_user_role` [management command][management-commands].\n\n**Changes**: Before Zulip 4.0 (feature level 36), this endpoint was\navailable to all organization administrators.\n\n[support]: /help/contact-support\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdReactivate = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/reactivate',
    tags: ['users'],
    summary: 'Reactivate a user',
    description:
      "[Reactivates a\nuser](https://zulip.com/help/deactivate-or-reactivate-a-user)\ngiven their user ID.\n\nIf the user is a bot whose owner is deactivated, the acting user\nbecomes the bot's owner, and the bot's API key is regenerated.\n\n**Changes**: Starting with Zulip 13.0 (feature level 516),\nthe bot's API key is regenerated when reactivating a bot changes\nits owner. This change was also backported to the Zulip 12.x\nseries, at feature level 501.\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdStatus = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/status',
    tags: ['users'],
    summary: "Get a user's status",
    description:
      'Get the [status](/help/status-and-availability) currently set by a\nuser in the organization.\n\n**Changes**: New in Zulip 9.0 (feature level 262). Previously,\nuser statuses could only be fetched via the [`POST\n/register`](/api/register-queue) endpoint.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdStatus = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/status',
    tags: ['users'],
    summary: 'Update user status',
    description:
      'Administrator endpoint for changing the [status](/help/status-and-availability) of\nanother user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 473), only\nbots could not access this API endpoint, regardless of the\nrole of the bot.\n\nNew in Zulip 11.0 (feature level 407).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdOrEmailPresence = os
  .route({
    method: 'GET',
    path: '/users/{user_id_or_email}/presence',
    tags: ['users'],
    summary: "Get a user's presence",
    description:
      "Get the presence status for a specific user.\n\nThis endpoint is most useful for embedding data about a user's\npresence status in other sites (e.g. an employee directory). Full\nZulip clients like mobile/desktop apps will want to use the [main\npresence endpoint](/api/get-presence), which returns data for all\nactive users in the organization, instead.\n",
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['users'],
    summary: 'Get own user',
    description:
      'Get basic data about the user/bot that requests this endpoint.\n\n**Changes**: Removed `is_billing_admin` field in Zulip 10.0 (feature level 363), as it was\nreplaced by the `can_manage_billing_group` realm setting.\n',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMe = os
  .route({
    method: 'DELETE',
    path: '/users/me',
    tags: ['users'],
    summary: 'Deactivate own user',
    description:
      "Deactivates the current user's account. See also the administrative endpoint for\n[deactivating another user](/api/deactivate-user).\n\nThis endpoint is primarily useful to Zulip clients providing a user settings UI.\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeApiKeyRegenerate = os
  .route({
    method: 'POST',
    path: '/users/me/api_key/regenerate',
    tags: ['users'],
    summary: 'Regenerate your API key',
    description:
      "!!! warn \"\"\n\n     **Note**: Users should treat their Zulip API key as\n     [carefully as they would their password](/help/protect-your-account).\n\nGenerate a new API key for the user making the request.\n\nChanging a user's API key will immediately log them out of Zulip\non devices registered for [mobile push notifications][mobile-push].\n\n**Changes**: Before Zulip 12.0 (feature level 492),\nregenerating a user's API key didn't remove all of the user's\n[E2EE push device registrations](/api/register-push-device),\nso E2EE push notifications could still be sent.\n\n[mobile-push]: https://zulip.readthedocs.io/en/latest/production/mobile-push-notifications.html\n",
    successDescription: 'Success.',
  })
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
        v.metadata({ examples: [{ result: 'success', msg: '', api_key: 'a1b2c3d4e5f6g7h8i9j0' }] }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeAlertWords = os
  .route({
    method: 'GET',
    path: '/users/me/alert_words',
    tags: ['users'],
    summary: 'Get all alert words',
    description:
      "Get all of the user's configured [alert words][alert-words].\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeAlertWords = os
  .route({
    method: 'POST',
    path: '/users/me/alert_words',
    tags: ['users'],
    summary: 'Add alert words',
    description:
      "Add words (or phrases) to the user's set of configured [alert words][alert-words].\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeAlertWords = os
  .route({
    method: 'DELETE',
    path: '/users/me/alert_words',
    tags: ['users'],
    summary: 'Remove alert words',
    description:
      "Remove words (or phrases) from the user's set of configured [alert words][alert-words].\n\nAlert words are case insensitive.\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMePresence = os
  .route({
    method: 'POST',
    path: '/users/me/presence',
    tags: ['users'],
    summary: 'Update your presence',
    description:
      'Update the current user\'s [presence][availability] and fetch presence data\nof other users in the organization.\n\nThis endpoint is meant to be used by clients for both:\n\n- Reporting the current user\'s presence status (`"active"` or `"idle"`)\n  to the server.\n\n- Obtaining the presence data of all other users in the organization via\n  regular polling.\n\nAccurate user presence is one of the most expensive parts of any\nchat application (in terms of bandwidth and other resources). Therefore,\nit is important that clients implementing Zulip\'s user presence system\nuse the modern [`last_update_id`](#parameter-last_update_id) protocol to\nminimize fetching duplicate user presence data.\n\nClient apps implementing presence are recommended to also consume [`presence`\nevents](/api/get-events#presence)), in order to learn about newly online users\nimmediately.\n\nThe Zulip server is responsible for implementing [invisible mode][invisible],\nwhich disables sharing a user\'s presence data. Nonetheless, clients\nshould check the `presence_enabled` field in user objects in order to\ndisplay the current user as online or offline based on whether they are\nsharing their presence information.\n\n**Changes**: As of Zulip 8.0 (feature level 228), if the\n`CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level setting is\n`true`, then user presence data in the response is [limited to users\nthe current user can see/access][limit-visibility].\n\n[limit-visibility]: /help/guest-users#configure-whether-guests-can-see-all-other-users\n[invisible]: /help/status-and-availability#invisible-mode\n[availability]: /help/status-and-availability#availability\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeProfileData = os
  .route({
    method: 'DELETE',
    path: '/users/me/profile_data',
    tags: ['users'],
    summary: 'Remove your profile data',
    description:
      "Remove the current user's [profile data](/help/edit-your-profile) for\none or more of the [custom profile fields](/help/custom-profile-fields)\nconfigured in the organization.\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersMeProfileData = os
  .route({
    method: 'PATCH',
    path: '/users/me/profile_data',
    tags: ['users'],
    summary: 'Update your profile data',
    description:
      "Update the current user's [profile data](/help/edit-your-profile) for\none or more of the [custom profile fields](/help/custom-profile-fields)\nconfigured in the organization.\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeStatus = os
  .route({
    method: 'POST',
    path: '/users/me/status',
    tags: ['users'],
    summary: 'Update your status',
    description:
      "Change your [status](/help/status-and-availability).\n\nA request to this endpoint will only change the parameters passed.\nFor example, passing just `status_text` requests a change in the status\ntext, but will leave the status emoji unchanged.\n\nClients that wish to set the user's status to a specific value should\npass all supported parameters.\n\n**Changes**: In Zulip 5.0 (feature level 86), added support for\n`emoji_name`, `emoji_code`, and `reaction_type` parameters.\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeStreamIdTopics = os
  .route({
    method: 'GET',
    path: '/users/me/{stream_id}/topics',
    tags: ['channels'],
    summary: 'Get topics in a channel',
    description:
      "Get all topics the user has access to in a specific channel.\n\nNote that for [private channels with\nprotected history](/help/channel-permissions#private-channels),\nthe user will only have access to topics of messages sent after they\n[subscribed to](/api/subscribe) the channel. Similarly, a user's\n[bot](/help/bots-overview#bot-type) will only have access to messages\nsent after the bot was subscribed to the channel, instead of when the\nuser subscribed.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      allow_empty_topic_name: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeSubscriptions = os
  .route({
    method: 'GET',
    path: '/users/me/subscriptions',
    tags: ['channels'],
    summary: 'Get subscribed channels',
    description: 'Get all channels that the user is subscribed to.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      include_subscribers: v.optional(
        v.optional(v.picklist(['true', 'false', 'partial']), 'false'),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeSubscriptions = os
  .route({
    method: 'POST',
    path: '/users/me/subscriptions',
    tags: ['channels'],
    summary: 'Subscribe to a channel',
    description:
      'Subscribe one or more users to one or more channels.\n\nIf any of the specified channels do not exist, they are automatically\ncreated. The initial [channel settings](/api/update-stream) will be determined\nby the optional parameters, like `invite_only`, detailed below.\n\nNote that the ability to subscribe oneself and/or other users\nto a specified channel depends on the [channel\'s permissions\nsettings](/help/channel-permissions).\n\n**Changes**: Before Zulip 10.0 (feature level 362),\nsubscriptions in archived channels could not be modified.\n\nBefore Zulip 10.0 (feature level 357), the\n`can_subscribe_group` permission, which allows members of the\ngroup to subscribe themselves to the channel, did not exist.\n\nBefore Zulip 10.0 (feature level 349), a user cannot subscribe\nother users to a private channel without being subscribed\nto that channel themselves. Now, If a user is part of\n`can_add_subscribers_group`, they can subscribe themselves or other\nusers to a private channel without being subscribed to that channel.\n\nRemoved `stream_post_policy` and `is_announcement_only`\nparameters in Zulip 10.0 (feature level 333), as permission to post\nin the channel is now controlled by `can_send_message_group`.\n\nBefore Zulip 8.0 (feature level 208), if a user specified by the\n[`principals`][principals-param] parameter was a deactivated user,\nor did not exist, then an HTTP status code of 403 was returned with\n`code: "UNAUTHORIZED_PRINCIPAL"` in the error response. As of this\nfeature level, an HTTP status code of 400 is returned with\n`code: "BAD_REQUEST"` in the error response for these cases.\n\n[principals-param]: /api/subscribe#parameter-principals\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeSubscriptions = os
  .route({
    method: 'DELETE',
    path: '/users/me/subscriptions',
    tags: ['channels'],
    summary: 'Unsubscribe from a channel',
    description:
      'Unsubscribe yourself or other users from one or more channels.\n\nIn addition to managing the current user\'s subscriptions, this\nendpoint can be used to remove other users from channels. This\nis possible in 3 situations:\n\n- Organization administrators can remove any user from any\n  channel.\n- Users can remove a bot that they own from any channel that\n  the user [can access](/help/channel-permissions).\n- Users can unsubscribe any user from a channel if they [have\n  access](/help/channel-permissions) to the channel and are a\n  member of the [user group](/api/get-user-groups) specified\n  by the [`can_remove_subscribers_group`][can-remove-parameter]\n  for the channel.\n\nWhen other users are removed from a channel, they may receive\na direct message notifying them that they were unsubscribed by\nthe current user; see\n[`send_messages_to_removed_subscribers`][send-notifications-param]\nbelow.\n\n**Changes**: Prior to Zulip 13.0 (feature level 515), the\nserver never sent direct messages to users who were unsubscribed\nfrom one or more channels by the current user.\n\nBefore Zulip 10.0 (feature level 362), subscriptions in archived\nchannels could not be modified.\n\nBefore Zulip 8.0 (feature level 208), if a user specified by\nthe [`principals`][principals-param] parameter was a\ndeactivated user, or did not exist, then an HTTP status code\nof 403 was returned with `code: "UNAUTHORIZED_PRINCIPAL"` in\nthe error response. As of this feature level, an HTTP status\ncode of 400 is returned with `code: "BAD_REQUEST"` in the\nerror response for these cases.\n\nBefore Zulip 8.0 (feature level 197),\nthe `can_remove_subscribers_group` setting\nwas named `can_remove_subscribers_group_id`.\n\nBefore Zulip 7.0 (feature level 161), the\n`can_remove_subscribers_group_id` for all channels was always\nthe system group for organization administrators.\n\nBefore Zulip 6.0 (feature level 145), users had no special\nprivileges for managing bots that they own.\n\n[principals-param]: /api/unsubscribe#parameter-principals\n[can-remove-parameter]: /api/subscribe#parameter-can_remove_subscribers_group\n[send-notifications-param]: /api/unsubscribe#parameter-send_messages_to_removed_subscribers\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersMeSubscriptionsMutedTopics = os
  .route({
    method: 'PATCH',
    path: '/users/me/subscriptions/muted_topics',
    tags: ['channels'],
    summary: 'Topic muting',
    description:
      '[Mute or unmute a topic](/help/mute-a-topic) within a channel that\nthe current user is subscribed to.\n\n**Changes**: Deprecated in Zulip 7.0 (feature level 170). Clients connecting\nto newer servers should use the [POST /user_topics](/api/update-user-topic)\nendpoint, as this endpoint may be removed in a future release.\n\nBefore Zulip 7.0 (feature level 169), this endpoint\nreturned an error if asked to mute a topic that was already muted\nor asked to unmute a topic that had not previously been muted.\n',
    deprecated: true,
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeMutedUsersMutedUserId = os
  .route({
    method: 'POST',
    path: '/users/me/muted_users/{muted_user_id}',
    tags: ['users'],
    summary: 'Mute a user',
    description:
      '[Mute a user](/help/mute-a-user) from the perspective of the requesting\nuser. Messages sent by muted users will be automatically marked as read\nand hidden for the user who muted them.\n\nMuted users should be implemented by clients as follows:\n\n- The server will immediately mark all messages sent by the muted\n  user as read. This will automatically clear any existing mobile\n  push notifications related to the muted user.\n- The server will mark any new messages sent by the muted user as read\n  for the requesting user\'s account, which prevents all email and mobile\n  push notifications.\n- Clients should exclude muted users from presence lists or other UI\n  for viewing or composing one-on-one direct messages. One-on-one direct\n  messages sent by muted users should be hidden everywhere in the Zulip UI.\n- Channel messages and group direct messages sent by the muted\n  user should avoid displaying the content and name/avatar,\n  but should display that N messages by a muted user were\n  hidden (so that it is possible to interpret the messages by\n  other users who are talking with the muted user).\n- Group direct message conversations including the muted user\n  should display muted users as "Muted user", rather than\n  showing their name, in lists of such conversations, along with using\n  a blank grey avatar where avatars are displayed.\n- Administrative/settings UI elements for showing "All users that exist\n  on this channel or realm", e.g. for organization\n  administration or showing channel subscribers, should display\n  the user\'s name as normal.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      muted_user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeMutedUsersMutedUserId = os
  .route({
    method: 'DELETE',
    path: '/users/me/muted_users/{muted_user_id}',
    tags: ['users'],
    summary: 'Unmute a user',
    description:
      '[Unmute a user](/help/mute-a-user#see-your-list-of-muted-users)\nfrom the perspective of the requesting user.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      muted_user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeApnsDeviceToken = os
  .route({
    method: 'POST',
    path: '/users/me/apns_device_token',
    tags: ['users'],
    summary: 'Add an APNs device token',
    description:
      'This endpoint adds an APNs device token to register for iOS push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406). Clients connecting\nto newer servers and with E2EE push notifications support should use the\n[Register E2EE push device](/api/register-push-device) endpoint, as this\nendpoint will be removed in a future release.\n',
    deprecated: true,
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeApnsDeviceToken = os
  .route({
    method: 'DELETE',
    path: '/users/me/apns_device_token',
    tags: ['users'],
    summary: 'Remove an APNs device token',
    description:
      'This endpoint removes an APNs device token for iOS push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406) and will be\nremoved in a future release. Clients connecting to newer servers and\nwith E2EE push notifications support should delete the account record\nin their local accounts table that corresponds to the `push_account_id`\nsupplied when registering via the [Register E2EE push device](/api/register-push-device)\nendpoint, to stop displaying notifications for that registration.\n',
    deprecated: true,
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeAndroidGcmRegId = os
  .route({
    method: 'POST',
    path: '/users/me/android_gcm_reg_id',
    tags: ['users'],
    summary: 'Add an FCM registration token',
    description:
      'This endpoint adds an FCM registration token for push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406). Clients connecting\nto newer servers and with E2EE push notifications support should use the\n[Register E2EE push device](/api/register-push-device) endpoint, as this\nendpoint will be removed in a future release.\n',
    deprecated: true,
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeAndroidGcmRegId = os
  .route({
    method: 'DELETE',
    path: '/users/me/android_gcm_reg_id',
    tags: ['users'],
    summary: 'Remove an FCM registration token',
    description:
      'This endpoint removes an FCM registration token for push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406) and will be\nremoved in a future release. Clients connecting to newer servers and\nwith E2EE push notifications support should delete the account record\nin their local accounts table that corresponds to the `push_account_id`\nsupplied when registering via the [Register E2EE push device](/api/register-push-device)\nendpoint, to stop displaying notifications for that registration.\n',
    deprecated: true,
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdSubscriptionsStreamId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/subscriptions/{stream_id}',
    tags: ['channels'],
    summary: 'Get subscription status',
    description:
      'Check whether a user is subscribed to a channel.\n\n**Changes**: Prior to Zulip 12.0 (feature level 458), this endpoint\ndid not support querying subscriptions of bot users.\n\nNew in Zulip 3.0 (feature level 12).\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdChannels = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/channels',
    tags: ['channels'],
    summary: "Get a user's subscribed channels",
    description:
      'Gets the list of channels that the target user is subscribed to.\n\nThe [channel security model](/help/channel-permissions) means only those\nsubscribed channels to which the acting user has metadata access are\nreturned.\n\nFor organization administrators, this is guaranteed to be all channels\nthe target user is subscribed to, since organization administrators\nimplicitly have metadata access to all channels.\n\n**Changes**: Prior to Zulip 12.0 (feature level 458), target users that\nwere bots resulted in a permissions error.\n\nNew in Zulip 12.0 (feature level 440).\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeAvatar = os
  .route({
    method: 'POST',
    path: '/users/me/avatar',
    tags: ['users'],
    summary: 'Upload your profile picture',
    description:
      'Upload a new [profile picture](/help/change-your-profile-picture)\nfor the current user.\n\nThe maximum allowed file size is available in the `max_avatar_file_size_mib`\nfield in the [`POST /register`](/api/register-queue) response.\n\nIn organizations that\n[restrict profile picture changes](/help/restrict-profile-picture-changes),\nonly administrators can use this endpoint.\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeAvatar = os
  .route({
    method: 'DELETE',
    path: '/users/me/avatar',
    tags: ['users'],
    summary: 'Delete your profile picture',
    description:
      "Delete the current user's uploaded [profile picture](/help/change-your-profile-picture),\nreverting to the organization's\n[default style for profile pictures](/help/configure-default-profile-pictures).\n\nThis endpoint is idempotent: if the current user has not uploaded a\ncustom profile picture, the request succeeds without making any\nchanges.\n\nIn organizations that\n[restrict profile picture changes](/help/restrict-profile-picture-changes),\nonly administrators can use this endpoint.\n\n**Changes**: Prior to Zulip 12.0 (feature level 443), this endpoint\nwas not idempotent; calling it when the current user had not\nuploaded a custom profile picture would still increment their\navatar version and send a redundant user update event to\nclients.\n",
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeSubscriptionsProperties = os
  .route({
    method: 'POST',
    path: '/users/me/subscriptions/properties',
    tags: ['channels'],
    summary: 'Bulk update subscription settings',
    description:
      "Update the current user's personal settings for channels they are\nsubscribed to. These settings include [color](/help/change-the-color-of-a-channel),\n[muting](/help/mute-a-channel), [pinning](/help/pin-a-channel)\nand [per-channel notification settings](/help/channel-notifications).\n\nThere is a single channel alternative to this bulk endpoint:\n[`POST /users/me/subscriptions/{stream_id}`](/api/update-subscription-property).\n\n**Changes**: Prior to Zulip 5.0 (feature level 111), the response object\nincluded the `subscription_data` in the request. The endpoint now returns\nthe more ergonomic [`ignored_parameters_unsupported`][ignored-parameters]\narray instead.\n\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n",
    successDescription: 'Success.',
  })
  .output(IgnoredParametersSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersMeSubscriptionsStreamId = os
  .route({
    method: 'PATCH',
    path: '/users/me/subscriptions/{stream_id}',
    tags: ['channels'],
    summary: 'Update a subscription setting',
    description:
      "Update the current user's personal settings for a specific channel they\nare subscribed to. These settings include [color](/help/change-the-color-of-a-channel),\n[muting](/help/mute-a-channel), [pinning](/help/pin-a-channel)\nand [per-channel notification settings](/help/channel-notifications).\n\nThis is a single channel alternative to the bulk endpoint:\n[`POST /users/me/subscriptions/properties`](/api/update-subscription-settings).\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersEmail = os
  .route({
    method: 'GET',
    path: '/users/{email}',
    tags: ['users'],
    summary: 'Get a user by email',
    description:
      "Fetch details for a single user in the organization given a Zulip\nAPI email address.\n\nYou can also fetch details on [all users in the organization](/api/get-users)\nor [by user ID](/api/get-user).\n\nFetching by user ID is generally recommended when possible,\nas a user might [change their email address](/help/change-your-email-address)\nor change their [email address visibility](/help/configure-email-visibility),\neither of which could change the client's ability to look them up by that\nemail address.\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nStarting with Zulip 10.0 (feature level 302), the real email\naddress can be used in the `email` parameter and will fetch the target user's\ndata if and only if the target's email visibility setting permits the requester\nto see the email address.\nThe dummy email addresses of the form `user{id}@{realm.host}` still work, and\nwill now work for **all** users, via identifying them by the embedded user ID.\n\nNew in Zulip Server 4.0 (feature level 39).\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      email: v.string(),
      client_gravatar: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_custom_profile_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersEmail = os
  .route({
    method: 'PATCH',
    path: '/users/{email}',
    tags: ['users'],
    summary: 'Update a user by email',
    description:
      "Administrative endpoint to update the details of another user in the organization by their email address.\nWorks the same way as [`PATCH /users/{user_id}`](/api/update-user) but fetching the target user by their\nreal email address.\n\nThe requester needs to have permission to view the target user's real email address, subject to the\nuser's email address visibility setting. Otherwise, the dummy address of the format\n`user{id}@{realm.host}` needs be used. This follows the same rules as `GET /users/{email}`.\n\n**Changes**: New in Zulip 10.0 (feature level 313).\n",
    successDescription: 'Success.',
  })
  .input(v.object({ email: v.string() }))
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}',
    tags: ['users'],
    summary: 'Get a user',
    description:
      "Fetch details for a single user in the organization.\n\nYou can also fetch details on [all users in the organization](/api/get-users)\nor [by a user's Zulip API email](/api/get-user-by-email).\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nNew in Zulip 3.0 (feature level 1).\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      client_gravatar: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_custom_profile_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}',
    tags: ['users'],
    summary: 'Deactivate a user',
    description:
      "[Deactivates a\nuser](https://zulip.com/help/deactivate-or-reactivate-a-user)\ngiven their user ID.\n\nNote that any bots controlled by the user will be deactivated\nbefore the user; clients that don't want this behavior are\nexpected to prompt the user to adjust the bot's owners before\nmaking this API request.\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      actions: v.optional(
        v.partial(
          v.object({
            delete_profile: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Whether to delete the user\'s profile by updating their name\nto "Deleted user" and removing their profile picture.\n',
              ),
            ),
            delete_public_channel_messages: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to delete messages in public channels.'),
            ),
            delete_private_channel_messages: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to delete messages in private channels.'),
            ),
            delete_direct_messages: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to delete direct messages.'),
            ),
          }),
        ),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}',
    tags: ['users'],
    summary: 'Update a user',
    description:
      "Administrative endpoint to update the details of another user in the organization.\n\nSupports everything an administrator can do to edit details of another\nuser's account, including editing full name,\n[role](/help/user-roles), and [custom profile\nfields](/help/custom-profile-fields).\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
