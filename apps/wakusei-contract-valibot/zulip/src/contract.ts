import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AnchorSchema,
  ApiKeyResponseSchema,
  AttachmentSchema,
  BasicBotSchema,
  BasicChannelBaseSchema,
  BasicChannelSchema,
  BotConfigurationSchema,
  BotSchema,
  ChannelFolderSchema,
  CustomProfileFieldSchema,
  DefaultChannelGroupSchema,
  DraftSchema,
  EmailAddressVisibilitySchema,
  EmojiReactionEventSchema,
  EventIdSchemaSchema,
  EventTypeSchemaSchema,
  GroupPermissionSettingSchema,
  GroupSettingValueSchema,
  IgnoredParametersSuccessSchema,
  InviteSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  LegacyPresenceFormatSchema,
  MessagesBaseSchema,
  MessagesEventSchema,
  ModernPresenceFormatSchema,
  NavigationViewSchema,
  OnboardingStepSchema,
  ProfileDataSchema,
  RealmAuthenticationMethodSchema,
  RealmDomainSchema,
  RealmEmojiSchema,
  RealmExportSchema,
  RealmPlaygroundSchema,
  ReminderSchema,
  SavedSnippetSchema,
  ScheduledMessageSchema,
  SubscriptionSchema,
  UserBaseSchema,
  UserGroupSchema,
  UserSchema,
  UserStatusSchema,
  WebhookConfigOptionSchema,
  WebhookUrlOptionSchema,
} from './components'

export const contract = {
  postFetchApiKey: oc
    .route({
      method: 'POST',
      path: '/fetch_api_key',
      tags: ['authentication'],
      summary: 'Fetch an API key (production)',
      description:
        'This API endpoint is used by clients such as the Zulip mobile and\nterminal apps to implement password-based authentication. Given the\nuser\'s Zulip login credentials, it returns a Zulip API key that the client\ncan use to make requests as the user.\n\nThis endpoint is only useful for Zulip servers/organizations with\nEmailAuthBackend or LDAPAuthBackend enabled.\n\nThe Zulip mobile apps also support SSO/social authentication (GitHub\nauth, Google auth, SAML, etc.) that does not use this endpoint. Instead,\nthe mobile apps reuse the web login flow passing the `mobile_flow_otp` in\na webview, and the credentials are returned to the app (encrypted) via a redirect\nto a `zulip://` URL.\n\n!!! warn ""\n\n    **Note:** If you signed up using passwordless authentication and\n    never had a password, you can [reset your password](/help/change-your-password).\n\nSee the [API keys](/api/api-keys) documentation for more details\non how to download an API key manually.\n\nIn a [Zulip development environment](https://zulip.readthedocs.io/en/latest/development/overview.html),\nsee also [the unauthenticated variant](/api/dev-fetch-api-key).\n',
      successDescription: 'Valid credentials the client can use to access the Zulip API:\n',
    })
    .output(ApiKeyResponseSchema),
  postJwtFetchApiKey: oc
    .route({
      method: 'POST',
      path: '/jwt/fetch_api_key',
      tags: ['authentication'],
      summary: 'Fetch an API key (JWT)',
      description:
        'This API endpoint is used by clients to implement JSON Web Token\n(JWT) authentication. Given a JWT identifying a Zulip user, it\nreturns a Zulip API key that the client can use to make requests\nas the user.\n\n!!! warn ""\n\n    **Note:** This endpoint is only useful for Zulip servers/organizations\n    with [JSON web token authentication][prod-jwt-auth] enabled.\n\nSee the [API keys](/api/api-keys) documentation for more details\non how to manage API keys manually.\n\n**Changes**: New in Zulip 7.0 (feature level 160).\n\n[prod-jwt-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#json-web-tokens-jwt\n',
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
            api_key: v.pipe(
              v.string(),
              v.description(
                'The API key that can be used to authenticate as the requested user.\n',
              ),
            ),
            email: v.pipe(
              v.string(),
              v.description('The email address of the user who owns the API key.\n'),
            ),
            user: v.optional(
              v.pipe(
                v.intersect([
                  UserBaseSchema,
                  v.partial(
                    v.strictObject({
                      user_id: v.any(),
                      delivery_email: v.nullable(v.any()),
                      email: v.any(),
                      full_name: v.any(),
                      date_joined: v.any(),
                      is_active: v.any(),
                      is_owner: v.any(),
                      is_admin: v.any(),
                      is_guest: v.any(),
                      is_bot: v.any(),
                      bot_type: v.nullable(v.any()),
                      bot_owner_id: v.nullable(v.any()),
                      role: v.any(),
                      timezone: v.any(),
                      avatar_url: v.nullable(v.any()),
                      avatar_version: v.any(),
                      is_imported_stub: v.any(),
                    }),
                  ),
                ]),
                v.description(
                  'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
                ),
              ),
            ),
          }),
          v.metadata({
            examples: [
              {
                api_key: 'gjA04ZYcqXKalvYMA8OeXSfzUOLrtbZv',
                email: 'hamlet@zulip.com',
                msg: '',
                result: 'success',
              },
            ],
          }),
        ),
      ]),
    ),
  postDevFetchApiKey: oc
    .route({
      method: 'POST',
      path: '/dev_fetch_api_key',
      tags: ['authentication'],
      summary: 'Fetch an API key (development only)',
      description:
        'For easy testing of mobile apps and other clients and against Zulip\ndevelopment servers, we support fetching a Zulip API key for any user\non the development server without authentication (so that they can\nimplement analogues of the one-click login process available for Zulip\ndevelopment servers on the web).\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
      successDescription: 'Success.',
    })
    .output(ApiKeyResponseSchema),
  getDevListUsers: oc
    .route({
      method: 'GET',
      path: '/dev_list_users',
      tags: ['authentication'],
      summary: 'List users (development only)',
      description:
        'Get a list of all, non-bot users in a [Zulip development\nserver](https://zulip.readthedocs.io/en/latest/development/overview.html).\nThis endpoint is used by mobile developers to fetch users for the\ndevelopment login flow.\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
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
              direct_admins: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      email: v.pipe(
                        v.string(),
                        v.description('The email of the dev admin user.\n'),
                      ),
                      realm_url: v.pipe(
                        v.string(),
                        v.description("The URL of the dev admin user's organization.\n"),
                      ),
                    }),
                  ),
                ),
                v.description('A list of administrators in the development server.\n'),
              ),
              direct_users: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      email: v.pipe(v.string(), v.description('The email of the dev user.\n')),
                      realm_url: v.pipe(
                        v.string(),
                        v.description("The URL of the dev user's organization.\n"),
                      ),
                    }),
                  ),
                ),
                v.description('A list of non-admin users in the development server.\n'),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                direct_admins: [{ email: 'iago@zulip.com', realm_url: 'http://localhost:9991' }],
                direct_users: [{ email: 'hamlet@zulip.com', realm_url: 'http://localhost:9991' }],
              },
            ],
          }),
        ),
      ]),
    ),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['real_time_events'],
      summary: 'Get events from an event queue',
      description:
        'This endpoint allows you to receive new events from\n[a registered event queue](/api/register-queue).\n\nLong-lived clients should use the\n`event_queue_longpoll_timeout_seconds` property returned by\n`POST /register` as the client-side HTTP request timeout for\ncalls to this endpoint. It is guaranteed to be higher than\nheartbeat timeout and should be respected by clients to\navoid breaking when heartbeat timeout increases.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        queue_id: v.string(),
        last_event_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        dont_block: v.optional(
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
              events: v.pipe(
                v.array(
                  v.union([
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('alert_words')]),
                          alert_words: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when that user's set of configured\n[alert words](/help/dm-mention-alert-notifications#alert-words) have changed.\n",
                      ),
                      v.metadata({
                        examples: [{ type: 'alert_words', alert_words: ['alert_word'], id: 0 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_settings')]),
                          op: v.literal('update'),
                          property: v.pipe(
                            v.string(),
                            v.description('Name of the changed setting.\n'),
                          ),
                          value: v.pipe(
                            v.union([v.boolean(), v.pipe(v.number(), v.integer()), v.string()]),
                            v.description('New value of the changed setting.\n'),
                          ),
                          language_name: v.pipe(
                            v.string(),
                            v.description(
                              'Present only if the setting to be changed is\n`default_language`. Contains the name of the\nnew default language in English.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when that user's settings have changed.\n\n**Changes**: In Zulip 12.0 (feature level 439), the deprecated, legacy\n`update_display_settings` and `update_global_notifications` event types\nwere removed entirely. All clients should be using this event type for\nupdates to a user's settings.\n\nNew in Zulip 5.0 (feature level 89), replaced and deprecated the\n`update_display_settings` and `update_global_notifications` event types.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'user_settings',
                            op: 'update',
                            property: 'high_contrast_mode',
                            value: false,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_user')]),
                          op: v.literal('update'),
                          person: v.pipe(
                            v.union([
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The ID of modified user.\n'),
                                    ),
                                    full_name: v.pipe(
                                      v.string(),
                                      v.description('The new full name for the user.\n'),
                                    ),
                                  }),
                                ),
                                v.description('When a user changes their full name.\n'),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user who is affected by this change.\n',
                                      ),
                                    ),
                                    avatar_url: v.pipe(
                                      v.string(),
                                      v.description('The URL of the new avatar for the user.\n'),
                                    ),
                                    avatar_source: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The new avatar data source type for the user. Valid values are:\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n- "U" = Uploaded by user\n\n**Changes**: The "J" value is new in Zulip 12.0 (feature level 466).\n',
                                      ),
                                    ),
                                    avatar_url_medium: v.pipe(
                                      v.string(),
                                      v.description('The new medium-size avatar URL for user.\n'),
                                    ),
                                    avatar_version: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        "The version number for the user's avatar. This is useful\nfor cache-busting.\n",
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('When a user changes their avatar.\n'),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The ID of modified user.\n'),
                                    ),
                                    email: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The Zulip API email of the user.\n\n**Deprecated**: This field will be removed in a future\nrelease as it is redundant with the `user_id`.\n',
                                      ),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    timezone: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The IANA identifier of the new profile time zone for the user.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'When a user changes their [profile time zone](/help/change-your-timezone).\n',
                                ),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user/bot whose owner has changed.\n',
                                      ),
                                    ),
                                    bot_owner_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The user ID of the new bot owner.\n'),
                                    ),
                                  }),
                                ),
                                v.description('When the owner of a bot changes.\n'),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user affected by this change.\n',
                                      ),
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
                                        'The new [role](/api/roles-and-permissions) of the user.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'When the [role](/help/user-roles) of a user changes.\n',
                                ),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user affected by this change.\n',
                                      ),
                                    ),
                                    delivery_email: v.pipe(
                                      v.nullable(v.string()),
                                      v.description(
                                        'The new delivery email of the user.\n\nThis value can be `null` if the affected user\nchanged their `email_address_visibility` setting\nsuch that you cannot access their real email.\n\n**Changes**: Before Zulip 7.0 (feature level 163),\n`null` was not a possible value for this event as\nit was only sent to the affected user when their\nemail address was changed.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  "When the value of a user's delivery email as visible to you changes,\neither due to the email address changing or your access to the user's\nemail changing via an update to their `email_address_visibility`\nsetting.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this event was\nsent only to the affected user, and this event would only be triggered\nby changing the affected user's delivery email.\n",
                                ),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user affected by this change.\n',
                                      ),
                                    ),
                                    custom_profile_field: v.pipe(
                                      v.partial(
                                        v.strictObject({
                                          id: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'The ID of the custom profile field which user updated.\n',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.nullable(v.string()),
                                            v.description(
                                              "User's personal value for this custom profile field,\nor `null` if unset.\n",
                                            ),
                                          ),
                                          rendered_value: v.pipe(
                                            v.string(),
                                            v.description(
                                              "The `value` rendered in HTML. Will only be present for\ncustom profile field types that support Markdown rendering.\n\nThis user-generated HTML content should be rendered\nusing the same CSS and client-side security protections\nas are used for message content.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Object containing details about the custom\nprofile data change.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'When the user updates one of their custom profile\nfields.\n',
                                ),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user affected by this change.\n',
                                      ),
                                    ),
                                    new_email: v.pipe(
                                      v.string(),
                                      v.description(
                                        "The new value of `email` for the user. The client\nshould update any data structures associated\nwith this user to use this new value as the\nuser's Zulip API email address.\n",
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  "When the Zulip API email address of a user changes,\neither due to the user's email address changing, or\ndue to changes in the user's\n[email address visibility][help-email-visibility].\n\n[help-email-visibility]: /help/configure-email-visibility\n",
                                ),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user affected by this change.\n',
                                      ),
                                    ),
                                    is_active: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'A boolean describing whether the user account has been deactivated.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  "When a user is deactivated or reactivated. Only\nusers who can access the modified user under the\norganization's `can_access_all_users_group` policy\nwill receive this event.\n\nClients receiving a deactivation event should\nremove the user from all user groups in their data\nstructures, because deactivated users cannot be\nmembers of groups.\n\n**Changes**: Prior to Zulip 10.0 (feature level\n303), reactivation events were sent to users who\ncould not access the reactivated user due to a\n`can_access_all_users_group` policy. Also,\npreviously, Clients were not required to update\ngroup membership records during user deactivation.\n\nNew in Zulip 8.0 (feature level 222). Previously the server\nsent a `realm_user` event with `op` field set to `remove`\nwhen deactivating a user and a `realm_user` event with `op`\nfield set to `add` when reactivating a user.\n",
                                ),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user affected by this change.\n',
                                      ),
                                    ),
                                    is_imported_stub: v.pipe(
                                      v.boolean(),
                                      v.description('This value is always `false`.'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'When an imported user logs into the organization for\nthe first time.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n',
                                ),
                              ),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The ID of the user affected by this change.\n',
                                      ),
                                    ),
                                    date_joined: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The time when the user logged in to their account\nfor the first time.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Sent when the `date_joined` value is updated after an\nimported stub user or a user created via the API logs\nin for the first time.\n\n**Changes**: New in Zulip 12.0 (feature level 475).\n',
                                ),
                              ),
                            ]),
                            v.description(
                              'Object containing the changed details of the user.\nIt has multiple forms depending on the value changed.\n\n**Changes**: Removed `is_billing_admin` field in Zulip 10.0\n(feature level 363), as it was replaced by the\n`can_manage_billing_group` realm setting.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent generally to all users who can access the modified\nuser for changes in the set of users or those users metadata.\n\n**Changes**: Prior to Zulip 8.0 (feature level 228), this event\nwas sent to all users in the organization.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_user',
                            op: 'update',
                            person: {
                              avatar_source: 'G',
                              avatar_url:
                                'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=3',
                              avatar_url_medium:
                                'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&s=500&version=3',
                              avatar_version: 3,
                              user_id: 10,
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('subscription')]),
                          op: v.literal('add'),
                          subscriptions: v.pipe(
                            v.array(SubscriptionSchema),
                            v.description(
                              'A list of dictionaries where each dictionary contains\ninformation about one of the subscribed channels.\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when that user's channel subscriptions\nhave changed (either the set of subscriptions or their properties).\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'subscription',
                            op: 'add',
                            subscriptions: [
                              {
                                name: 'test',
                                stream_id: 9,
                                is_archived: false,
                                creator_id: null,
                                description: '',
                                rendered_description: '',
                                invite_only: false,
                                is_web_public: false,
                                stream_post_policy: 1,
                                history_public_to_subscribers: true,
                                first_message_id: null,
                                folder_id: 1,
                                is_recently_active: true,
                                message_retention_days: null,
                                is_announcement_only: false,
                                color: '#76ce90',
                                is_muted: false,
                                pin_to_top: false,
                                web_left_sidebar_topics_order: 0,
                                audible_notifications: null,
                                desktop_notifications: null,
                                email_notifications: null,
                                push_notifications: null,
                                wildcard_mentions_notify: null,
                                in_home_view: true,
                                stream_weekly_traffic: null,
                                can_add_subscribers_group: 2,
                                can_remove_subscribers_group: 2,
                                can_subscribe_group: 2,
                                subscribers: [10],
                              },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('subscription')]),
                          op: v.literal('remove'),
                          subscriptions: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    stream_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The ID of the channel.\n'),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('The name of the channel.\n'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Dictionary containing details about the unsubscribed channel.\n',
                                ),
                              ),
                            ),
                            v.description(
                              'A list of dictionaries, where each dictionary contains\ninformation about one of the newly unsubscribed channels.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when that user has been unsubscribed\nfrom one or more channels.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'subscription',
                            op: 'remove',
                            subscriptions: [{ name: 'test', stream_id: 9 }],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('subscription')]),
                          op: v.literal('update'),
                          stream_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The ID of the channel whose subscription details have changed.\n',
                            ),
                          ),
                          property: v.pipe(
                            v.string(),
                            v.description(
                              'The property of the subscription which has changed. For details on the\nvarious subscription properties that a user can change, see\n[POST /users/me/subscriptions/properties](/api/update-subscription-settings).\n\nClients should generally handle an unknown property received here without\ncrashing, since that will naturally happen when connecting to a Zulip\nserver running a new version that adds a new subscription property.\n\n**Changes**: As of Zulip 6.0 (feature level 139), updates to the `is_muted`\nproperty or the deprecated `in_home_view` property will send two `subscription`\nupdate events, one for each property, to support clients fully migrating to\nuse the `is_muted` property. Prior to this feature level, updates to either\nproperty only sent one event with the deprecated `in_home_view` property.\n',
                            ),
                          ),
                          value: v.pipe(
                            v.union([v.pipe(v.number(), v.integer()), v.boolean(), v.string()]),
                            v.description('The new value of the changed property.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when a property of the user's\nsubscription to a channel has been updated. This event is used\nonly for personal properties like `is_muted` or `pin_to_top`.\nSee the [`stream op: update` event](/api/get-events#stream-update)\nfor updates to global properties of a channel.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            op: 'update',
                            type: 'subscription',
                            property: 'pin_to_top',
                            value: true,
                            stream_id: 11,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('subscription')]),
                          op: v.literal('peer_add'),
                          stream_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'The IDs of channels that have new or updated subscriber data.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `stream_id` integer.\n',
                            ),
                          ),
                          user_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'The IDs of the users who are newly visible as subscribed to\nthe specified channels.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `user_id` integer.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent when another user subscribes to a channel, or their\nsubscription is newly visible to the current user.\n\nWhen a user subscribes to a channel, the current user will receive this\nevent only if they [have permission to see the channel's subscriber\nlist](/help/channel-permissions). When the current user gains permission\nto see a given channel's subscriber list, they will receive this event\nfor the existing subscriptions to the channel.\n\n**Changes**: Prior to Zulip 8.0 (feature level 220), this event was\nincorrectly not sent to guest users when subscribers to web-public\nchannels and subscribed public channels changed.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent when\na user gained access to a channel due to their [role\nchanging](/help/user-roles).\n\nPrior to Zulip 6.0 (feature level 134), this event was not sent when a\nprivate channel was made public.\n\nIn Zulip 4.0 (feature level 35), the singular `user_id` and `stream_id`\nintegers included in this event were replaced with plural `user_ids` and\n`stream_ids` integer arrays.\n\nIn Zulip 3.0 (feature level 19), the `stream_id` field was added to\nidentify the channel the user subscribed to, replacing the `name` field.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'subscription',
                            op: 'peer_add',
                            stream_ids: [9],
                            user_ids: [12],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('subscription')]),
                          op: v.literal('peer_remove'),
                          stream_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'The IDs of the channels from which the users have been\nunsubscribed from.\n\nWhen a user is deactivated, the server will send this event\nremoving the user\'s subscriptions before the `realm_user` event\nfor the user\'s deactivation.\n\n**Changes**: Before Zulip 12.0 (feature level 428), this event\nwas incorrectly not sent when deactivating a user subscribed to\narchived channels. Clients supporting older server versions and\nmaintaining peer subscriber data need to remove all channel\nsubscriptions for a user when processing the `realm_user` event\nwith `op="remove"`.\n\n**Changes**: Before Zulip 10.0 (feature level 377), this event\nwas not sent on user deactivation.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `stream_id` integer.\n',
                            ),
                          ),
                          user_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'The IDs of the users who have been unsubscribed.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `user_id` integer.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to other users when users have been unsubscribed\nfrom channels. Sent to all users if the channel is public or to only\nthe existing subscribers if the channel is private.\n\n**Changes**: Prior to Zulip 8.0 (feature level 220), this event was\nincorrectly not sent to guest users when subscribers to web-public\nchannels and subscribed public channels changed.\n\nIn Zulip 4.0 (feature level 35), the singular `user_id` and\n`stream_id` integers included in this event were replaced\nwith plural `user_ids` and `stream_ids` integer arrays.\n\nIn Zulip 3.0 (feature level 19), the `stream_id` field was\nadded to identify the channel the user unsubscribed from,\nreplacing the `name` field.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'subscription',
                            op: 'peer_remove',
                            stream_ids: [9],
                            user_ids: [12],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('message')]),
                          message: MessagesEventSchema,
                          flags: v.pipe(
                            v.array(v.string()),
                            v.description(
                              "The user's [message flags][message-flags] for the message.\n\nClients should inspect the flags field rather than assuming that\nnew messages are unread; [muted users](/api/mute-user), messages\nsent by the current user, and more subtle scenarios can result\nin a new message that the server has already marked as read for\nthe user.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                            ),
                          ),
                          local_message_id: v.pipe(
                            v.string(),
                            v.description(
                              'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo).\nOnly present if [`local_id`](/api/send-message#parameter-local_id) and\n[`queue_id`](/api/send-message#parameter-queue_id) were passed by the\nclient when the message was sent to the server.\n\nThe same unique string-format identifier chosen by the client to identify\nthe locally echoed message (which was the value passed as the `local_id`\nparameter). This lets the client know unambiguously that it should\nreplace the locally echoed message, rather than adding this new message\n(which would be correct if the user had sent the new message from another\ndevice).\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event type for messages.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'message',
                            message: {
                              id: 31,
                              sender_id: 10,
                              content:
                                '<p>First message ...<a href="user_uploads/2/ce/2Xpnnwgh8JWKxBXtTfD6BHKV/zulip.txt">zulip.txt</a></p>',
                              recipient_id: 23,
                              timestamp: 1594825416,
                              client: 'test suite',
                              subject: 'test',
                              topic_links: [],
                              is_me_message: false,
                              reactions: [],
                              submessages: [],
                              sender_full_name: 'King Hamlet',
                              sender_email: 'user10@zulip.testserver',
                              sender_realm_str: 'zulip',
                              display_recipient: 'Denmark',
                              type: 'stream',
                              stream_id: 1,
                              avatar_url: null,
                              content_type: 'text/html',
                            },
                            flags: [],
                            id: 1,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('has_zoom_token')]),
                          value: v.pipe(
                            v.boolean(),
                            v.description(
                              'A boolean specifying whether the user has zoom\ntoken or not.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when the user completes the OAuth flow\nfor the [Zoom integration](/help/configure-call-provider). Clients need\nto know whether initiating Zoom OAuth is required before creating a Zoom\ncall.\n",
                      ),
                      v.metadata({ examples: [{ type: 'has_zoom_token', value: true, id: 0 }] }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('has_webex_token')]),
                          value: v.pipe(
                            v.boolean(),
                            v.description(
                              'A boolean specifying whether the user has a Webex access token.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when the user completes the OAuth flow for\nthe [Webex integration](/help/configure-call-provider). Clients need to\nknow whether initiating Webex OAuth flow is required before creating a\nWebex call.\n",
                      ),
                      v.metadata({ examples: [{ type: 'has_webex_token', value: true, id: 0 }] }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('has_google_meet_token'),
                          ]),
                          value: v.pipe(
                            v.boolean(),
                            v.description(
                              'A boolean specifying whether the user has a Google Meet access token.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when the user completes the OAuth flow\nfor the [Google Meet integration](/help/configure-call-provider).\nClients need to know whether initiating Google Meet OAuth is required\nbefore creating a Google Meet call.\n\n**Changes**: New in Zulip 13.0 (feature level 514).\n",
                      ),
                      v.metadata({
                        examples: [{ type: 'has_google_meet_token', value: true, id: 0 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('invites_changed')]),
                        }),
                      ),
                      v.description(
                        'A simple event sent when the set of invitations changes.\nThis event is sent to organization administrators and the creator of\nthe changed invitation; this tells clients they need to refetch\ndata from `GET /invites` if they are displaying UI containing active\ninvitations.\n\n**Changes**: Before Zulip 8.0 (feature level 209), this event was\nonly sent to organization administrators.\n',
                      ),
                      v.metadata({ examples: [{ type: 'invites_changed', id: 0 }] }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_user')]),
                          op: v.literal('add'),
                          person: UserSchema,
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when a new\nuser joins or when a guest user gains access to a user.\nProcessing this event is important to being able to display\nbasic details on other users given only their ID.\n\nIf the current user is a guest whose access to a newly created user\nis limited by a `can_access_all_users_group` policy, and the event\nqueue was registered with the `user_list_incomplete` client\ncapability, then the event queue will not receive an event for such\na new user. If a newly created user is inaccessible to the current\nuser via such a policy, but the client lacks `user_list_incomplete`\nclient capability, then this event will be delivered to the queue,\nwith an "Unknown user" object with the usual format but placeholder\ndata whose only variable content is the user ID.\n\n**Changes**: Before Zulip 8.0 (feature level 232), the\n`user_list_incomplete` client capability did not exist, and so all\nclients whose access to a new user was prevented by\n`can_access_all_users_group` policy would receive a fake "Unknown\nuser" event for such a user.\n\nStarting with Zulip 8.0 (feature level 228),\nthis event is also sent when a guest user gains access to\na user.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_user',
                            op: 'add',
                            person: {
                              email: 'foo@zulip.com',
                              delivery_email: null,
                              user_id: 38,
                              avatar_version: 1,
                              is_admin: false,
                              is_owner: false,
                              is_guest: false,
                              role: 400,
                              is_bot: false,
                              full_name: 'full name',
                              timezone: '',
                              is_active: true,
                              date_joined: '2020-07-15T15:04:02.030833+00:00',
                              avatar_url:
                                'https://secure.gravatar.com/avatar/c6b5578d4964bd9c5fae593c6868912a?d=identicon&version=1',
                              profile_data: {},
                              is_imported_stub: false,
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_user')]),
                          op: v.literal('remove'),
                          person: v.pipe(
                            v.partial(
                              v.strictObject({
                                user_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('The ID of the deactivated user.\n'),
                                ),
                                full_name: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The full name of the user.\n\n**Deprecated**: We expect to remove this field in the future.\n',
                                  ),
                                  v.metadata({ deprecated: true }),
                                ),
                              }),
                            ),
                            v.description('Object containing details of the deactivated user.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to guest users when they lose access to a user.\n\n**Changes**: As of Zulip 8.0 (feature level 228), this event is no\nlonger deprecated.\n\nIn Zulip 8.0 (feature level 222), this event was deprecated and no\nlonger sent to clients. Prior to this feature level, it was sent to all\nusers in a Zulip organization when a user was deactivated.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_user',
                            op: 'remove',
                            person: { user_id: 35, full_name: 'Foo Bot' },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('presence')]),
                          presences: v.pipe(
                            v.record(v.string(), ModernPresenceFormatSchema),
                            v.description(
                              'Only present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nA dictionary mapping user IDs to the presence data (modern\nformat) for the modified user(s). Clients should support\nupdating multiple users in a single event.\n\n**Changes**: New in Zulip 11.0 (feature level 419).\n',
                            ),
                          ),
                          user_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe ID of the modified user.\n',
                            ),
                          ),
                          email: v.pipe(
                            v.string(),
                            v.description(
                              'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe Zulip API email of the user.\n\n**Deprecated**: This field will be removed in a future\nrelease as it is redundant with the `user_id`.\n',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                          server_timestamp: v.pipe(
                            v.number(),
                            v.description(
                              "Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe timestamp of when the Zulip server received the user's\npresence as a UNIX timestamp.\n",
                            ),
                          ),
                          presence: v.pipe(
                            v.record(
                              v.string(),
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    client: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The client\'s platform name.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `"website"` as the server no longer stores which\nclient submitted presence updates.\n',
                                      ),
                                    ),
                                    status: v.pipe(
                                      v.picklist(['idle', 'active']),
                                      v.description(
                                        'The status of the user on this client. Will be either `idle`\nor `active`.\n',
                                      ),
                                    ),
                                    timestamp: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        "The UNIX timestamp of when this client sent the user's presence\nto the server with the precision of a second.\n",
                                      ),
                                    ),
                                    pushable: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether the client is capable of showing mobile/push notifications\nto the user.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `false` as the server no longer stores which\nclient submitted presence updates.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  '`{client_name}`: Object containing the details of the user\'s\npresence.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `"website"` as the server no longer stores which\nclient submitted presence updates.\n\nPreviously, the object key was the client\'s platform name, for\nexample `website` or `ZulipDesktop`.\n',
                                ),
                              ),
                            ),
                            v.description(
                              'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nObject containing the presence data (legacy format) of the modified\nuser.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to all users in an organization when a user comes back\nonline after being offline for a while.\n\nIn addition to handling these events, a client that wants to\nmaintain presence data must poll the [main presence\nendpoint](https://zulip.com/api/get-presence). Most updates to\npresence data, refreshing the timestamps of users who are already\nonline, do not appear in the event queue. This design is an\noptimization by allowing those updates to be batched up, because\nthere is no urgency in the information that an already-online user\nis still online.\n\nThese events are provided because when a user transitions from\noffline to online, that is information the client may want to show\npromptly in the UI to avoid showing a confusing state (for example,\nif the newly-online user sends a message or otherwise demonstrates\nthey're online).\n\nIf the client supports the `simplified_presence_events` [client\ncapability](/api/register-queue#parameter-client_capabilities),\nthese events will include the `presences` field, which provides the\nmodified user's presence data in the modern format. Clients are\nstrongly encouraged to implement this client capability, as legacy\nformat support will be removed in a future release.\n\nIf the `CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level\nsetting is set to `true`, then the event is only sent to users\nwho can access the user who came back online.\n\n**Changes**: Prior to Zulip 11.0 (feature level 419), the\n`simplified_presence_events` client capability did not exist.\nTherefore, all events were in the legacy format, and did not\ninclude the `presences` field.\n\nPrior to Zulip 8.0 (feature level 228), this event was sent to all\nusers in the organization.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'presence',
                            user_id: 10,
                            email: 'user10@zulip.testserver',
                            server_timestamp: 1594825445.3200784,
                            presence: {
                              website: {
                                client: 'website',
                                status: 'idle',
                                timestamp: 1594825445,
                                pushable: false,
                              },
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('stream')]),
                          op: v.literal('create'),
                          streams: v.pipe(
                            v.array(BasicChannelSchema),
                            v.description(
                              'Array of objects, each containing\ndetails about the newly added channel(s).\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent when a new channel is created to users who can see\nthe new channel exists (for private channels, only subscribers and\norganization administrators will receive this event).\n\nThis event is also sent when a user gains access to a channel they\npreviously [could not access](/help/channel-permissions), such as\nwhen their [role](/help/user-roles) changes, a\nprivate channel is made public, or a guest user is subscribed\nto a public (or private) channel.\n\nThis event is also sent when a channel is unarchived but only\nto clients that did not declare the `archived_channels` [client\ncapability][client-capabilities].\n\nNote that organization administrators who are not subscribed will\nnot be able to see content on the channel; just that it exists.\n\n**Changes**: Prior to Zulip 11.0 (feature level 378), this\nevent was sent to all the users who could see the channel when it\nwas unarchived.\n\nPrior to Zulip 8.0 (feature level 220), this event was incorrectly\nnot sent to guest users a web-public channel was created.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent\nwhen a user gained access to a channel due to their role changing.\n\nPrior to Zulip 8.0 (feature level 192), this event was not sent\nwhen guest users gained access to a public channel by being\nsubscribed.\n\nPrior to Zulip 6.0 (feature level 134), this event was not sent\nwhen a private channel was made public.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'stream',
                            op: 'create',
                            streams: [
                              {
                                name: 'private',
                                stream_id: 12,
                                is_archived: false,
                                description: '',
                                rendered_description: '',
                                date_created: 1691057093,
                                creator_id: 11,
                                invite_only: true,
                                is_web_public: false,
                                stream_post_policy: 1,
                                history_public_to_subscribers: false,
                                first_message_id: null,
                                folder_id: 1,
                                is_recently_active: true,
                                message_retention_days: null,
                                default_push_notifications: false,
                                is_announcement_only: false,
                                can_add_subscribers_group: 2,
                                can_remove_subscribers_group: 2,
                                can_subscribe_group: 2,
                                stream_weekly_traffic: null,
                                subscriber_count: 0,
                              },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('stream')]),
                          op: v.literal('delete'),
                          streams: v.pipe(
                            v.array(
                              v.partial(
                                v.strictObject({
                                  stream_id: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('ID of the deleted channel.\n'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array of objects, each containing ID of the channel that was deleted.\n\n**Changes**: **Deprecated** in Zulip 10.0 (feature level 343)\nand will be removed in a future release. Previously, these\nobjects additionally contained all the standard fields for a\nchannel object.\n',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                          stream_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Array containing the IDs of the channels that were deleted.\n\n**Changes**: New in Zulip 10.0 (feature level 343). Previously,\nthese IDs were available only via the legacy `streams` array.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent when a user loses access to a channel they previously\n[could access](/help/channel-permissions) because they are\nunsubscribed from a private channel or their [role](/help/user-roles)\nhas changed.\n\nThis event is also sent when a channel is archived but only\nto clients that did not declare the `archived_channels` [client\ncapability][client-capabilities].\n\n**Changes**: Prior to Zulip 11.0 (feature level 378), this\nevent was sent to all the users who could see the channel when it\nwas archived.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent\nwhen a user lost access to a channel due to their role changing.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'stream',
                            op: 'delete',
                            streams: [{ stream_id: 1 }, { stream_id: 2 }],
                            stream_ids: [1, 2],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('stream')]),
                          op: v.literal('update'),
                          stream_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the channel whose details have changed.\n'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the channel whose details have changed.\n'),
                          ),
                          property: v.pipe(
                            v.string(),
                            v.description(
                              'The property of the channel which has changed. See\n[GET /streams](/api/get-streams#response) response for details\non the various properties of a channel.\n\nClients should handle an "unknown" property received here without\ncrashing, since that can happen when connecting to a server running a\nnewer version of Zulip with new features.\n',
                            ),
                          ),
                          value: v.pipe(
                            v.union([
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    direct_members: v.pipe(
                                      v.array(v.pipe(v.number(), v.integer())),
                                      v.description(
                                        'The list of IDs of individual users in the collection of users with this permission.\n',
                                      ),
                                    ),
                                    direct_subgroups: v.pipe(
                                      v.array(v.pipe(v.number(), v.integer())),
                                      v.description(
                                        'The list of IDs of the groups in the collection of users with this permission.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'If an object, it will be a [group-setting value][setting-values] with these fields:\n\n[setting-values]: /api/group-setting-values\n',
                                ),
                              ),
                              v.pipe(v.number(), v.integer()),
                              v.boolean(),
                              v.nullable(v.string()),
                            ]),
                            v.description(
                              'The new value of the changed property.\n\n**Changes**: Starting with Zulip 11.0 (feature level 389),\nthis value can be `null` when a channel is removed from the folder.\n\nStarting with Zulip 10.0 (feature level 320), this\nfield can be an object for `can_remove_subscribers_group` property,\nwhich is a [group-setting value][setting-values], when the setting\nis set to a combination of users and groups.\n\n[setting-values]: /api/group-setting-values\n',
                            ),
                          ),
                          rendered_description: v.pipe(
                            v.string(),
                            v.description(
                              "Note: Only present if the changed property was `description`.\n\nThe short description of the channel rendered as HTML, intended to\nbe used when displaying the channel description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                            ),
                          ),
                          history_public_to_subscribers: v.pipe(
                            v.boolean(),
                            v.description(
                              'Note: Only present if the changed property was `invite_only`.\n\nWhether the history of the channel is public to its subscribers.\n\nCurrently always true for public channels (i.e. `"invite_only": false` implies\n`"history_public_to_subscribers": true`), but clients should not make that\nassumption, as we may change that behavior in the future.\n',
                            ),
                          ),
                          is_web_public: v.pipe(
                            v.boolean(),
                            v.description(
                              "Note: Only present if the changed property was `invite_only`.\n\nWhether the channel's history is now readable by web-public spectators.\n\n**Changes**: New in Zulip 5.0 (feature level 71).\n",
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users who can see that a channel exists\nwhen a property of that channel changes. See\n[GET /streams](/api/get-streams#response) response\nfor details on the various properties of a channel.\n\nThis event is also sent when archiving or unarchiving a\nchannel to all the users who can see that channel exists\nbut only to the clients that declared the `archived_channels`\n[client capability][client-capabilities].\n\n**Changes**: Prior to Zulip 11.0 (feature level 378),\nthis event was never sent when archiving or unarchiving\na channel.\n\nBefore Zulip 9.0 (feature level 256), this event was never\nsent when the `first_message_id` property of a channel was\nupdated because the oldest message that had been sent to it\nchanged.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            op: 'update',
                            type: 'stream',
                            property: 'invite_only',
                            value: true,
                            history_public_to_subscribers: true,
                            is_web_public: false,
                            stream_id: 11,
                            name: 'test',
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.intersect([
                        EmojiReactionEventSchema,
                        v.pipe(
                          v.partial(
                            v.strictObject({
                              id: EventIdSchemaSchema,
                              type: v.intersect([EventTypeSchemaSchema, v.literal('reaction')]),
                              op: v.literal('add'),
                              message_id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The ID of the message to which a reaction was\nadded.\n',
                                ),
                              ),
                              emoji_code: v.any(),
                              emoji_name: v.any(),
                              reaction_type: v.any(),
                              user_id: v.any(),
                            }),
                          ),
                          v.metadata({
                            examples: [
                              {
                                type: 'reaction',
                                op: 'add',
                                user_id: 10,
                                message_id: 32,
                                emoji_name: 'tada',
                                emoji_code: '1f389',
                                reaction_type: 'unicode_emoji',
                                id: 0,
                              },
                            ],
                          }),
                        ),
                      ]),
                      v.description(
                        'Event sent when a reaction is added to a message.\nSent to all users who were recipients of the message.\n',
                      ),
                    ),
                    v.pipe(
                      v.intersect([
                        EmojiReactionEventSchema,
                        v.pipe(
                          v.partial(
                            v.strictObject({
                              id: EventIdSchemaSchema,
                              type: v.intersect([EventTypeSchemaSchema, v.literal('reaction')]),
                              op: v.literal('remove'),
                              message_id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The ID of the message from which the reaction was\nremoved.\n',
                                ),
                              ),
                              emoji_code: v.any(),
                              emoji_name: v.any(),
                              reaction_type: v.any(),
                              user_id: v.any(),
                            }),
                          ),
                          v.metadata({
                            examples: [
                              {
                                type: 'reaction',
                                op: 'remove',
                                user_id: 10,
                                message_id: 52,
                                emoji_name: 'tada',
                                emoji_code: '1f389',
                                reaction_type: 'unicode_emoji',
                                id: 0,
                              },
                            ],
                          }),
                        ),
                      ]),
                      v.description(
                        'Event sent when a reaction is removed from a message.\nSent to all users who were recipients of the message.\n',
                      ),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('attachment')]),
                          op: v.literal('add'),
                          attachment: AttachmentSchema,
                          upload_space_used: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The total size of all files uploaded by in the organization,\nin bytes.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when the user uploads a new file\nin a Zulip message. Useful to implement live update in UI showing all files\nthe current user has uploaded.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'attachment',
                            op: 'add',
                            attachment: {
                              id: 1,
                              name: 'zulip.txt',
                              path_id: '2/ce/2Xpnnwgh8JWKxBXtTfD6BHKV/zulip.txt',
                              size: 6,
                              create_time: 1594825414,
                              message_ids: [],
                            },
                            upload_space_used: 6,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('attachment')]),
                          op: v.literal('update'),
                          attachment: AttachmentSchema,
                          upload_space_used: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The total size of all files uploaded by in the organization,\nin bytes.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when details of a file that user\nuploaded are changed. Most updates will be changes in the list of\nmessages that reference the uploaded file.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'attachment',
                            op: 'update',
                            attachment: {
                              id: 1,
                              name: 'zulip.txt',
                              path_id: '2/ce/2Xpnnwgh8JWKxBXtTfD6BHKV/zulip.txt',
                              size: 6,
                              create_time: 1594825414,
                              message_ids: [],
                            },
                            upload_space_used: 6,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('attachment')]),
                          op: v.literal('remove'),
                          attachment: v.pipe(
                            v.partial(
                              v.strictObject({
                                id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('The ID of the deleted attachment.\n'),
                                ),
                              }),
                            ),
                            v.description(
                              'Dictionary containing the ID of the deleted attachment.\n',
                            ),
                          ),
                          upload_space_used: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The total size of all files uploaded by in the organization,\nin bytes.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when the user deletes a file\nthey had uploaded. Useful primarily for UI showing all the files\nthe current user has uploaded.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'attachment',
                            op: 'remove',
                            attachment: { id: 1 },
                            upload_space_used: 0,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('device')]),
                          op: v.literal('add'),
                          device_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the new registered device.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when they [register a device](/api/register-client-device).\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                      ),
                      v.metadata({
                        examples: [{ id: 1, type: 'device', op: 'add', device_id: 1144 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('device')]),
                          op: v.literal('remove'),
                          device_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the device which deregistered.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when they deregister a device.\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                      ),
                      v.metadata({
                        examples: [{ id: 1, type: 'device', op: 'remove', device_id: 1144 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('device')]),
                          op: v.literal('update'),
                          device_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The ID of the registered device whose metadata changed.\n',
                            ),
                          ),
                          push_key_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'ID to reference the encryption key used to encrypt\npush notifications sent to the device.\n',
                            ),
                          ),
                          push_token_id: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'ID to reference the token provided by FCM/APNs to the device,\nwhich is registered to the push bouncer service.\n\nA `null` value means the referenced token expired.\n',
                            ),
                          ),
                          pending_push_token_id: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'ID to reference the token provided by FCM/APNs to the device,\nwhose registration is in progress to the push bouncer service.\n\nA `null` value means the pending registration succeeded.\n',
                            ),
                          ),
                          push_token_last_updated_timestamp: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The UNIX timestamp for the last time when `pending_push_token_id`\nwas set to a new non-null value, in UTC seconds.\n',
                            ),
                          ),
                          push_registration_error_code: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'If the push registration failed, a [Zulip API error code](/api/rest-error-handling)\nindicating the type of failure that occurred.\n\nThe following error codes have recommended client behavior:\n\n- `"INVALID_BOUNCER_PUBLIC_KEY"` - Inform the user to update app.\n- `"REQUEST_EXPIRED` - Retry with a fresh payload.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when the metadata in the\n`devices` dictionary for the user changes.\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\nBesides `id`, `type`, `op`, and `device_id`, all other fields\nare optional. Only fields whose values needs to be updated are\nincluded in the event.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                      ),
                      v.metadata({
                        examples: [
                          { id: 2, type: 'device', op: 'update', device_id: 12, push_key_id: 57 },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('submessage')]),
                          msg_type: v.pipe(v.string(), v.description('The type of the message.\n')),
                          content: v.pipe(
                            v.string(),
                            v.description('The new content of the submessage.\n'),
                          ),
                          message_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The ID of the message to which the submessage has been added.\n',
                            ),
                          ),
                          sender_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user who sent the message.\n'),
                          ),
                          submessage_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the submessage.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent when a submessage is added to a message.\n\nSubmessages are an **experimental** API used for widgets such as the\n`/poll` widget in Zulip.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'submessage',
                            msg_type: 'widget',
                            message_id: 970461,
                            submessage_id: 4737,
                            sender_id: 58,
                            content: '{"type":"vote","key":"58,1","vote":1}',
                            id: 28,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_status')]),
                          away: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the user has marked themself "away" with this status.\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 148);\nstarting with that feature level, `away` is a legacy way to\naccess the user\'s `presence_enabled` setting, with\n`away = !presence_enabled`. To be removed in a future release.\n',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                          status_text: v.pipe(
                            v.string(),
                            v.description(
                              'The text content of the status message.\n\nThis will be `""` for users who set a status without selecting\nor writing a message.\n',
                            ),
                          ),
                          emoji_name: v.pipe(
                            v.string(),
                            v.description(
                              'The [emoji name](/api/update-status#parameter-emoji_name) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                            ),
                          ),
                          emoji_code: v.pipe(
                            v.string(),
                            v.description(
                              'The [emoji code](/api/update-status#parameter-emoji_code) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                            ),
                          ),
                          reaction_type: v.pipe(
                            v.picklist(['unicode_emoji', 'realm_emoji', 'zulip_extra_emoji']),
                            v.description(
                              'The [emoji type](/api/update-status#parameter-reaction_type) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                            ),
                          ),
                          user_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user whose status changed.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users who can access the modified\nuser when the status of a user changes.\n\n**Changes**: Prior to Zulip 8.0 (feature level 228),\nthis event was sent to all users in the organization.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'user_status',
                            user_id: 10,
                            away: true,
                            status_text: 'out to lunch',
                            emoji_name: 'car',
                            emoji_code: '1f697',
                            reaction_type: 'unicode_emoji',
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('custom_profile_fields'),
                          ]),
                          fields: v.pipe(
                            v.array(CustomProfileFieldSchema),
                            v.description(
                              'An array of dictionaries where each dictionary contains\ndetails of a single new custom profile field for the Zulip\norganization.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when new custom\nprofile field types are configured for that Zulip organization.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'custom_profile_fields',
                            fields: [
                              {
                                id: 1,
                                name: 'Phone number',
                                type: 1,
                                hint: '',
                                field_data: '',
                                order: 1,
                                required: true,
                                editable_by_user: true,
                              },
                              {
                                id: 2,
                                name: 'Biography',
                                type: 2,
                                hint: 'What are you known for?',
                                field_data: '',
                                order: 2,
                                required: true,
                                editable_by_user: true,
                              },
                              {
                                id: 3,
                                name: 'Favorite food',
                                type: 1,
                                hint: "Or drink, if you'd prefer",
                                field_data: '',
                                order: 3,
                                required: false,
                                editable_by_user: true,
                              },
                              {
                                id: 4,
                                name: 'Favorite editor',
                                type: 3,
                                hint: '',
                                field_data:
                                  '{"0":{"text":"Vim","order":"1"},"1":{"text":"Emacs","order":"2"}}',
                                order: 4,
                                display_in_profile_summary: true,
                                required: true,
                                editable_by_user: true,
                              },
                              {
                                id: 5,
                                name: 'Birthday',
                                type: 4,
                                hint: '',
                                field_data: '',
                                order: 5,
                                required: false,
                                editable_by_user: false,
                              },
                              {
                                id: 6,
                                name: 'Favorite website',
                                type: 5,
                                hint: "Or your personal blog's URL",
                                field_data: '',
                                order: 6,
                                display_in_profile_summary: true,
                                required: false,
                                editable_by_user: true,
                              },
                              {
                                id: 7,
                                name: 'Mentor',
                                type: 6,
                                hint: '',
                                field_data: '',
                                order: 7,
                                required: true,
                                editable_by_user: false,
                              },
                              {
                                id: 8,
                                name: 'GitHub',
                                type: 7,
                                hint: 'Enter your GitHub username',
                                field_data: '{"subtype":"github"}',
                                order: 8,
                                required: true,
                                editable_by_user: true,
                                use_for_user_matching: true,
                              },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('default_stream_groups'),
                          ]),
                          default_stream_groups: v.pipe(
                            v.array(DefaultChannelGroupSchema),
                            v.description(
                              'An array of dictionaries where each dictionary\ncontains details about a single default channel group.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to all users in a Zulip organization when an organization\nadministrator changes the organization's configured default channel groups.\n\nDefault channel groups are an **experimental** feature that is not yet\nstabilized.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'default_stream_groups',
                            default_stream_groups: [
                              {
                                name: 'group1',
                                id: 2,
                                description: 'New description',
                                streams: [3, 1, 5],
                              },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('default_streams')]),
                          default_streams: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'An array of IDs of all the [default channels](/help/set-default-streams-for-new-users)\nin the organization.\n\n**Changes**: Before Zulip 10.0 (feature level 330),\nwe sent array of dictionaries where each dictionary\ncontained details about a single default stream for\nthe Zulip organization.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when the\ndefault channels in the organization are changed by an\norganization administrator.\n',
                      ),
                      v.metadata({
                        examples: [{ type: 'default_streams', default_streams: [2, 3], id: 0 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('delete_message')]),
                          message_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Only present for clients that support the `bulk_message_deletion`\n[client capability][client-capabilities].\n\nA sorted list containing the IDs of the newly deleted messages.\n\n**Changes**: Before Zulip 11.0 (feature level 393), this list was\nnot guaranteed to be sorted.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                            ),
                          ),
                          message_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Only present for clients that do not support the `bulk_message_deletion`\n[client capability][client-capabilities].\n\nThe ID of the newly deleted message.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                            ),
                          ),
                          message_type: v.pipe(
                            v.picklist(['private', 'stream']),
                            v.description(
                              'The type of message. Either `"stream"` or `"private"`.\n',
                            ),
                          ),
                          stream_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Only present if `message_type` is `"stream"`.\n\nThe ID of the channel to which the message was sent.\n',
                            ),
                          ),
                          topic: v.pipe(
                            v.string(),
                            v.description(
                              "Only present if `message_type` is `\"stream\"`.\n\nThe topic to which the message was sent.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name was empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent when a message has been deleted.\n\nSent to all users who currently are subscribed to the messages'\nrecipient. May also be sent to additional users who had access to\nthe deleted message, including, in particular, an administrator user\ndeleting messages in a channel that they are not subscribed to, but\nhave content access to. Clients can thus reliably remove the\nmessages from whatever view the administrator was using to delete\nthem.\n\nClients will receive an event of this type for message deletions\nthat the client itself initiated if and only if the user previously\nhad access to the deleted messages. (Some moderation actions, such\nas deleting all messages sent by a user, allow deleting DMs or\nprivate channel messages that the acting user cannot themselves\naccess. The user will not receive deletion events for such\ninaccessible messages).\n\nThis event is also sent when the user loses access to a message,\nsuch as when it is [moved to a channel][message-move-channel] that\nthe user does not [have permission to access][channel-access].\n\n**Changes**: Before Zulip 12.0 (feature level 457), an\nadministrator who initiated the deletion of messages that they did\nnot have permission to access could theoretically receive this event\nfor inaccessible messages. However, no Zulip feature actually\ngenerated events of that type.\n\nPrior to Zulip 12.0 (feature level 452) messages deleted via a\nmessage retention policy incorrectly failed to generate\n`delete_message` events.\n\nBefore Zulip 9.0 (feature level 274), this event was only sent to\nsubscribers of the message's recipient.\n\nBefore Zulip 5.0 (feature level 77), events\nfor direct messages contained additional `sender_id` and\n`recipient_id` fields.\n\n[message-move-channel]: /help/move-content-to-another-channel\n[channel-access]: /help/channel-permissions\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'delete_message',
                            message_type: 'private',
                            message_id: 37,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('muted_topics')]),
                          muted_topics: v.pipe(
                            v.array(
                              v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
                            ),
                            v.description(
                              'Array of tuples, where each tuple describes a muted topic.\nThe first element of the tuple is the channel name in which the topic\nhas to be muted, the second element is the topic name to be muted\nand the third element is an integer UNIX timestamp representing\nwhen the topic was muted.\n\n**Changes**: Deprecated in Zulip 6.0 (feature level\n134). Starting with this version, clients that explicitly\nrequested the replacement `user_topic` event type when\nregistering their event queue will not receive this legacy\nevent type.\n\nBefore Zulip 3.0 (feature level 1), the `muted_topics`\narray objects were 2-item tuples and did not include the timestamp\ninformation for when the topic was muted.\n',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when that user's set of\nconfigured muted topics have changed.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'muted_topics',
                            muted_topics: [['Denmark', 'topic', 1594825442]],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_topic')]),
                          stream_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the channel to which the topic belongs.\n'),
                          ),
                          topic_name: v.pipe(
                            v.string(),
                            v.description(
                              "The name of the topic.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                            ),
                          ),
                          last_updated: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'An integer UNIX timestamp representing when the user-topic\nrelationship was last changed.\n',
                            ),
                          ),
                          visibility_policy: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              "An integer indicating the user's visibility\npreferences for the topic, such as whether the topic\nis muted.\n\n- 0 = None. Used to indicate that the user no\n  longer has a special visibility policy for this topic.\n- 1 = Muted. Used to record [muted topics](/help/mute-a-topic).\n- 2 = Unmuted. Used to record unmuted topics.\n- 3 = Followed. Used to record [followed topics](/help/follow-a-topic).\n\n**Changes**: In Zulip 7.0 (feature level 219), added followed as\na visibility policy option.\n\nIn Zulip 7.0 (feature level 170), added unmuted as a visibility\npolicy option.\n",
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when the user mutes/unmutes\na topic, or otherwise modifies their personal per-topic\nconfiguration.\n\n**Changes**: New in Zulip 6.0 (feature level 134). Previously,\nclients were notified about changes in muted topic\nconfiguration via the `muted_topics` event type.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            id: 1,
                            type: 'user_topic',
                            stream_id: 1,
                            topic_name: 'topic',
                            last_updated: 1594825442,
                            visibility_policy: 1,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('muted_users')]),
                          muted_users: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The ID of the muted user.\n'),
                                    ),
                                    timestamp: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'An integer UNIX timestamp representing when the user was muted.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Object containing the user ID and timestamp of a muted user.\n',
                                ),
                              ),
                            ),
                            v.description(
                              'A list of dictionaries where each dictionary describes\na muted user.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when that user's set of\nconfigured [muted users](/api/mute-user) have changed.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'muted_users',
                            muted_users: [
                              { id: 1, timestamp: 1594825442 },
                              { id: 22, timestamp: 1654865392 },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('heartbeat')]),
                        }),
                      ),
                      v.description(
                        'Heartbeat events are sent by the server to avoid\nlongpolling connections being affected by networks that\nkill idle HTTP connections.\n\nClients do not need to do anything to process these\nevents, beyond the common `last_event_id` accounting.\n',
                      ),
                      v.metadata({ examples: [{ type: 'heartbeat', id: 0 }] }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('onboarding_steps')]),
                          onboarding_steps: v.pipe(
                            v.array(OnboardingStepSchema),
                            v.description(
                              'An array of dictionaries where each dictionary contains details about a\nsingle onboarding step.\n\n**Changes**: Before Zulip 8.0 (feature level 233), this array was named\n`hotspots`. Prior to this feature level, one-time notice onboarding\nsteps were not supported, and the `type` field in these objects did not\nexist as all onboarding steps were implicitly hotspots.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent when the set of onboarding steps to show for the current user\nhas changed (e.g. because the user dismissed one).\n\nClients that feature a similar tutorial experience to the Zulip web app\nmay want to handle these events.\n\n**Changes**: Before Zulip 8.0 (feature level 233), this event was named\n`hotspots`. Prior to this feature level, one-time notice onboarding\nsteps were not supported.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'onboarding_steps',
                            onboarding_steps: [
                              { type: 'one_time_notice', name: 'visibility_policy_banner' },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.strictObject({
                        id: EventIdSchemaSchema,
                        type: v.intersect([EventTypeSchemaSchema, v.literal('update_message')]),
                        user_id: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description(
                            'The ID of the user who sent the message.\n\nWill be `null` when event is for a rendering update of the original\nmessage, such as for an [inline URL preview][inline-url-previews].\n\n**Changes**: Prior to Zulip 5.0 (feature level 114), this field was\nomitted for [inline URL preview][inline-url-previews] updates.\n',
                          ),
                        ),
                        rendering_only: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the event only updates the rendered content of the message.\n\nThis field should be used by clients to determine if the event\nonly provides a rendering update to the message content,\nsuch as for an [inline URL preview][inline-url-previews].\nWhen `true`, the event does not reflect a user-generated edit\nand does not modify the message history.\n\n**Changes**: New in Zulip 5.0 (feature level 114). Clients can\ncorrectly identify these rendering update events prior to this\nfeature level by checking whether the `user_id` field was omitted.\n',
                          ),
                        ),
                        message_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            "The ID of the message which was edited or updated.\n\nThis field should be used to apply content edits to the client's\ncached message history, or to apply rendered content updates.\n\nIf the channel or topic was changed, the set of moved messages is\nencoded in the separate `message_ids` field, which is guaranteed\nto include `message_id`.\n",
                          ),
                        ),
                        message_ids: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(
                            'A sorted list of IDs of messages to which any channel or topic\nchanges encoded in this event should be applied.\n\nThis list always includes `message_id`, even when there are no\nchannel or topic changes to apply.\n\nThese messages are guaranteed to have all been previously sent\nto channel `stream_id` with topic `orig_subject`, and have been\nmoved to `new_stream_id` with topic `subject` (if those fields\nare present in the event).\n\nClients processing these events should update all cached message\nhistory associated with the moved messages (including adjusting\n`unread_msgs` data structures, where the client may not have the\nmessage itself in its history) to reflect the new channel and\ntopic.\n\nContent changes should be applied only to the single message\nindicated by `message_id`.\n\n**Changes**: Before Zulip 11.0 (feature level 393), this list\nwas not guaranteed to be sorted.\n',
                          ),
                        ),
                        flags: v.pipe(
                          v.array(v.string()),
                          v.description(
                            "The user's personal [message flags][message-flags] for the\nmessage with ID `message_id` following the edit.\n\nA client application should compare these to the original flags\nto identify cases where a mention or alert word was added by the\nedit.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                          ),
                        ),
                        edit_timestamp: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The UNIX timestamp when this message edit operation was processed by\nthe server, in UTC seconds.\n\n**Changes**: Prior to Zulip 5.0 (feature level 114), this field\nwas omitted for [inline URL preview][inline-url-previews] updates.\n',
                          ),
                        ),
                        stream_name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Only present if the message was edited and originally sent to a channel.\n\nThe name of the channel that the message was sent to. Clients\nare recommended to use the `stream_id` field instead.\n',
                            ),
                          ),
                        ),
                        stream_id: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Only present if the message was edited and originally sent to a channel.\n\nThe pre-edit channel for all of the messages with IDs in\n`message_ids`.\n\n**Changes**: As of Zulip 5.0 (feature level 112), this field\nis present for all edits to a channel message. Previously, it\nwas not present when only the content of the channel message was\nedited.\n',
                            ),
                          ),
                        ),
                        new_stream_id: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Only present if message(s) were moved to a different channel.\n\nThe post-edit channel for all of the messages with IDs in\n`message_ids`.\n',
                            ),
                          ),
                        ),
                        propagate_mode: v.optional(
                          v.pipe(
                            v.picklist(['change_one', 'change_later', 'change_all']),
                            v.description(
                              'Only present if this event moved messages to a different\ntopic and/or channel.\n\nThe choice the editing user made about which messages should be\naffected by a channel/topic edit:\n\n- `"change_one"`: Just change the one indicated in `message_id`.\n- `"change_later"`: Change messages in the same topic that had\n  been sent after this one.\n- `"change_all"`: Change all messages in that topic.\n\nThis parameter should be used to decide whether to change\nnavigation and compose box state in response to the edit. For\nexample, if the user was previously in topic narrow, and the\ntopic was edited with `"change_later"` or `"change_all"`, the Zulip\nweb app will automatically navigate to the new topic narrow.\nSimilarly, a message being composed to the old topic should\nhave its recipient changed to the new topic.\n\nThis navigation makes it much more convenient to move content\nbetween topics without disruption or messages continuing\nto be sent to the pre-edit topic by accident.\n',
                            ),
                          ),
                        ),
                        orig_subject: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Only present if this event moved messages to a different\ntopic and/or channel.\n\nThe pre-edit topic for all of the messages with IDs in\n`message_ids`.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual pre-edit topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                            ),
                          ),
                        ),
                        subject: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Only present if this event moved messages to a different topic;\nthis field will not be present when moving messages to the same\ntopic name in a different channel.\n\nThe post-edit topic for all of the messages with IDs in\n`message_ids`.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual post-edit topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                            ),
                          ),
                        ),
                        topic_links: v.optional(
                          v.pipe(
                            v.array(
                              v.partial(
                                v.strictObject({
                                  text: v.pipe(
                                    v.string(),
                                    v.description('The original link text present in the topic.\n'),
                                  ),
                                  url: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The expanded target url which the link points to.\n',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              "Only present if this event moved messages to a different topic;\nthis field will not be present when moving messages to the same\ntopic name in a different channel.\n\nData on any links to be included in the `topic`\nline (these are generated by\n[custom linkification filter](/help/add-a-custom-linkifier)\nthat match content in the message's topic.), corresponding\nto the post-edit topic.\n\n**Changes**: This field contained a list of urls before\nZulip 4.0 (feature level 46).\n\nNew in Zulip 3.0 (feature level 1). Previously, this field\nwas called `subject_links`; clients are recommended to\nrename `subject_links` to `topic_links` if present for\ncompatibility with older Zulip servers.\n",
                            ),
                          ),
                        ),
                        orig_content: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Only present if this event changed the message content.\n\nThe original content of the message with ID `message_id`\nimmediately prior to this edit, in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n',
                            ),
                          ),
                        ),
                        orig_rendered_content: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Only present if this event changed the message content.\n\nThe original content of the message with ID `message_id`\nimmediately prior to this edit, rendered as HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                            ),
                          ),
                        ),
                        content: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Only present if this event changed the message content or\nupdated the message content for an\n[inline URL preview][inline-url-previews].\n\nThe new content of the message with ID `message_id`, in the\noriginal [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n',
                            ),
                          ),
                        ),
                        rendered_content: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Only present if this event changed the message content or\nupdated the message content for an\n[inline URL preview][inline-url-previews].\n\nThe new content of the message with ID `message_id`,\nrendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                            ),
                          ),
                        ),
                        is_me_message: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Only present if this event changed the message content.\n\nWhether the message with ID `message_id` is now a\n[/me status message][status-messages].\n\n[status-messages]: /help/format-your-message-using-markdown#status-messages\n',
                            ),
                          ),
                        ),
                      }),
                      v.description(
                        "Event sent when a message's content, topic and/or\nchannel has been edited or when a message's content\nhas a rendering update, such as for an\n[inline URL preview][inline-url-previews].\nSent to all users who had received the original\nmessage.\n\n[inline-url-previews]: https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#inline-url-previews\n\n**Changes**: In Zulip 10.0 (feature level 284), removed the\n`prev_rendered_content_version` field as it is an internal\nserver implementation detail not used by any client.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'update_message',
                            user_id: 10,
                            edit_timestamp: 1594825451,
                            message_id: 58,
                            stream_name: 'Verona',
                            orig_content: 'hello',
                            orig_rendered_content: '<p>hello</p>',
                            content: 'new content',
                            rendered_content: '<p>new content</p>',
                            is_me_message: false,
                            propagate_mode: 'change_all',
                            stream_id: 5,
                            orig_subject: 'test',
                            subject: 'new_topic',
                            topic_links: [],
                            message_ids: [57, 58],
                            flags: [],
                            rendering_only: false,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('typing')]),
                          op: v.literal('start'),
                          message_type: v.pipe(
                            v.picklist(['direct', 'stream']),
                            v.description(
                              'Type of message being composed. Must be `"stream"` or `"direct"`.\n\n**Changes**: In Zulip 8.0 (feature level 215), replaced the\nvalue `"private"` with `"direct"`.\n\nNew in Zulip 4.0 (feature level 58). Previously, all typing\nnotifications were implicitly direct messages.\n',
                            ),
                          ),
                          sender: v.pipe(
                            v.partial(
                              v.strictObject({
                                user_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description("The user's ID.\n"),
                                ),
                                email: v.pipe(
                                  v.string(),
                                  v.description('The Zulip API email address for the user.\n'),
                                ),
                              }),
                            ),
                            v.description(
                              'Object describing the user who is typing the message.\n',
                            ),
                          ),
                          recipients: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The ID of the user.\n'),
                                    ),
                                    email: v.pipe(
                                      v.string(),
                                      v.description('The Zulip API email address for the user.\n'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Object containing the user ID and Zulip API email of a recipient.\n',
                                ),
                              ),
                            ),
                            v.description(
                              'Only present if `message_type` is `"direct"`.\n\nArray of dictionaries describing the set of users who would be\nrecipients of the message being typed. Each dictionary contains\ndetails about one of the recipients. The sending user is guaranteed\nto appear among the recipients.\n',
                            ),
                          ),
                          stream_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Only present if `message_type` is `"stream"`.\n\nThe unique ID of the channel to which message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
                            ),
                          ),
                          topic: v.pipe(
                            v.string(),
                            v.description(
                              "Only present if `message_type` is `\"stream\"`.\n\nTopic within the channel where the message is being typed.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\nNew in Zulip 4.0 (feature level 58). Previously, typing notifications\nwere only for direct messages.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent when a user starts typing a message.\n\nSent to all clients for users who would receive the\nmessage being typed, with the additional rule that typing\nnotifications for channel messages are only sent to clients\nthat included `stream_typing_notifications` in their\n[client capabilities][client-capabilities] when registering\nthe event queue.\n\nSee [POST /typing](/api/set-typing-status) endpoint for more details.\n\n**Changes**: Typing notifications for channel messages are new in\nZulip 4.0 (feature level 58).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'typing',
                            op: 'start',
                            message_type: 'direct',
                            sender: { user_id: 10, email: 'user10@zulip.testserver' },
                            recipients: [
                              { user_id: 8, email: 'user8@zulip.testserver' },
                              { user_id: 10, email: 'user10@zulip.testserver' },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('typing')]),
                          op: v.literal('stop'),
                          message_type: v.pipe(
                            v.picklist(['direct', 'stream']),
                            v.description(
                              'Type of message being composed. Must be `"stream"` or `"direct"`.\n\n**Changes**: In Zulip 8.0 (feature level 215), replaced the\nvalue `"private"` with `"direct"`.\n\nNew in Zulip 4.0 (feature level 58). Previously all typing\nnotifications were implicitly direct messages.\n',
                            ),
                          ),
                          sender: v.pipe(
                            v.partial(
                              v.strictObject({
                                user_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description("The user's ID.\n"),
                                ),
                                email: v.pipe(
                                  v.string(),
                                  v.description('The Zulip API email address for the user.\n'),
                                ),
                              }),
                            ),
                            v.description(
                              'Object describing the user who was previously typing the message.\n',
                            ),
                          ),
                          recipients: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.strictObject({
                                    user_id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The ID of the user.\n'),
                                    ),
                                    email: v.pipe(
                                      v.string(),
                                      v.description('The Zulip API email address for the user.\n'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Object containing the user ID and email of a recipient.\n',
                                ),
                              ),
                            ),
                            v.description(
                              'Only present if `message_type` is `"direct"`.\n\nArray of dictionaries describing the set of users who would be\nrecipients of the message that was previously being typed. Each\ndictionary contains details about one of the recipients. The\nsending user is guaranteed to appear among the recipients.\n',
                            ),
                          ),
                          stream_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Only present if `message_type` is `"stream"`.\n\nThe unique ID of the channel to which message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
                            ),
                          ),
                          topic: v.pipe(
                            v.string(),
                            v.description(
                              'Only present if `message_type` is `"stream"`.\n\nTopic within the channel where the message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent when a user stops typing a message.\n\nSent to all clients for users who would receive the message\nthat was previously being typed, with the additional rule\nthat typing notifications for channel messages are only sent to\nclients that included `stream_typing_notifications` in their\n[client capabilities][client-capabilities] when registering\nthe event queue.\n\nSee [POST /typing](/api/set-typing-status) endpoint for more details.\n\n**Changes**: Typing notifications for channel messages are new in\nZulip 4.0 (feature level 58).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'typing',
                            op: 'stop',
                            message_type: 'direct',
                            sender: { user_id: 10, email: 'user10@zulip.testserver' },
                            recipients: [
                              { user_id: 8, email: 'user8@zulip.testserver' },
                              { user_id: 10, email: 'user10@zulip.testserver' },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('typing_edit_message'),
                          ]),
                          op: v.literal('start'),
                          sender_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The ID of the user who is typing the edit of the\nmessage.\n\nClients should be careful to display this user as the person who\nis typing, not that of the sender of the message, in case a\ncollaborative editing feature be might be added in the future.\n',
                            ),
                          ),
                          message_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Indicates the message id of the message that is being edited.\n',
                            ),
                          ),
                          recipient: v.pipe(
                            v.partial(
                              v.strictObject({
                                type: v.pipe(
                                  v.picklist(['direct', 'channel']),
                                  v.description(
                                    'Type of message being composed. Must be `"channel"` or `"direct"`.\n',
                                  ),
                                ),
                                channel_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Only present if `type` is `"channel"`.\n\nThe unique ID of the channel to which message is being edited.\n',
                                  ),
                                ),
                                topic: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Only present if `type` is `"channel"`.\n\nTopic within the channel where the message is being edited.\n',
                                  ),
                                ),
                                user_ids: v.pipe(
                                  v.array(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    'Present only if `type` is `direct`.\n\nThe user IDs of every recipient of this direct message.\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Object containing details about recipients of message edit typing notification.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent when a user starts editing a message.\nEvent sent when a user starts typing in a textarea to edit the\ncontent of a message. See the [edit message typing notifications\nendpoint](/api/set-typing-status-for-message-edit).\n\nClients requesting `typing_edit_message` event type that have\n`receives_typing_notifications` enabled will receive this event if\nthey would have been notified if the message's content edit were to\nbe saved (E.g., because they were a direct message recipient or\nare a subscribe to the channel).\n\n**Changes**: New in Zulip 10.0 (feature level 351). Previously,\ntyping notifications were not available when editing messages.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'typing_edit_message',
                            op: 'start',
                            sender_id: 10,
                            recipient: { type: 'direct', user_ids: [8, 10] },
                            message_id: 7,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('typing_edit_message'),
                          ]),
                          op: v.literal('stop'),
                          sender_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user who sent the message.\n'),
                          ),
                          message_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Indicates the message id of the message that is being edited.\n',
                            ),
                          ),
                          recipient: v.pipe(
                            v.partial(
                              v.strictObject({
                                type: v.pipe(
                                  v.picklist(['direct', 'channel']),
                                  v.description(
                                    'Type of message being composed. Must be `"channel"` or `"direct"`.\n',
                                  ),
                                ),
                                channel_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Only present if `type` is `"channel"`.\n\nThe unique ID of the channel to which message is being edited.\n',
                                  ),
                                ),
                                topic: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Only present if `type` is `"channel"`.\n\nTopic within the channel where the message is being edited.\n',
                                  ),
                                ),
                                user_ids: v.pipe(
                                  v.array(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    'Present only if `type` is `direct`.\n\nThe user IDs of every recipient of this direct message.\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Object containing details about recipients of message edit typing notification.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent when a user stops typing in a textarea to edit the\ncontent of a message. See the [edit message typing notifications\nendpoint](/api/set-typing-status-for-message-edit).\n\nClients requesting `typing_edit_message` event type that have\n`receives_typing_notifications` enabled will receive this event if\nthey would have been notified if the message's content edit were to\nbe saved (E.g., because they were a direct message recipient or\nare a subscribe to the channel).\n\n**Changes**: New in Zulip 10.0 (feature level 351). Previously,\ntyping notifications were not available when editing messages.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'typing_edit_message',
                            op: 'stop',
                            sender_id: 10,
                            message_id: 31,
                            recipient: { type: 'direct', user_ids: [8, 10] },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('url_embed_data')]),
                          content: v.pipe(
                            v.string(),
                            v.description('The raw Markdown content that was re-rendered.\n'),
                          ),
                          rendered_content: v.pipe(
                            v.string(),
                            v.description(
                              'That content re-rendered as HTML, with the fetched URL\nembed data included.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user when the server finishes fetching the\n[URL embed data](/help/image-video-and-website-previews) for\ncontent they asked it to render via\n[`POST /messages/render`](/api/render-message) with\n`populate_url_embed_data`, if that changes the rendered\ncontent.\n\nBecause fetching that data can be slow, the render response\nomits what the server did not already have; this event then\ndelivers the content re-rendered with the fetched data, so the\nclient can live-update what it is displaying. The event is sent\nto all of the user's clients.\n\nClients should apply `rendered_content` only if `content` still\nmatches what they are displaying, since the user may have\nedited it while the data was being fetched.\n\nThe server tracks only the user's most recent render with\n`populate_url_embed_data`, across all of their clients.\nRequesting another, from any client, drops an earlier one\nthat is still queued or still being fetched, as does leaving\nit queued for several minutes. Clients should therefore not\nexpect this event for every render they request.\n\n**Changes**: New in Zulip 13.0 (feature level 513).\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'url_embed_data',
                            content: 'https://example.com/',
                            rendered_content:
                              '<p><a href="https://example.com/">https://example.com/</a></p>\\n<div class="message_embed"><a class="message_embed_image" href="https://example.com/" style="background-image: url(&quot;https://example.com/image.png&quot;)"></a><div class="data-container"><div class="message_embed_title"><a href="https://example.com/" title="Example Domain">Example Domain</a></div><div class="message_embed_description">This domain is for use in documentation examples.</div></div></div>',
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('update_message_flags'),
                          ]),
                          op: v.literal('add'),
                          operation: v.pipe(
                            v.literal('add'),
                            v.description(
                              'Old name for the `op` field in this event type.\n\n**Deprecated** in Zulip 4.0 (feature level 32), and\nreplaced by the `op` field.\n',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                          flag: v.pipe(
                            v.string(),
                            v.description('The [flag][message-flags] that was added.\n'),
                          ),
                          messages: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Array containing the IDs of all messages to which\nthe flag was added.\n',
                            ),
                          ),
                          all: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the specified flag was added to all messages.\nThis field is only relevant for the `"read"` flag, and\nwill be `false` for all other flags.\n\nWhen `true` for the `"read"` flag, then the `messages`\narray will be empty.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to a user when [message flags][message-flags] are added\nto messages.\n\nThis can reflect a direct user action, or can be the indirect\nconsequence of another action. Whatever the cause, if there\'s a change\nin the set of message flags that the user has for a message, then an\n`update_message_flags` event will be sent with the change. Note\nthat this applies when the user already had access to the message, and\ncontinues to have access to it. When a message newly appears or\ndisappears, a [`message`][message-event] or\n[`delete_message`][message-delete] event is sent instead.\n\nSome examples of actions that trigger an `update_message_flags`\nevent:\n\n- The `"starred"` flag is added when the user chooses to [star a\n  message](/help/star-a-message).\n- The `"read"` flag is added when the user marks messages as read by\n  scrolling through them, or uses [Mark all messages as read][all-read]\n  on a conversation.\n- The `"read"` flag is added when the user [mutes](/help/mute-a-user) a\n  message\'s sender.\n- The `"read"` flag is added after the user unsubscribes from a channel,\n  or messages are moved to a not-subscribed channel, provided the user\n  can still access the messages at all. Note a\n  [`delete_message`][message-delete] event is sent in the case where the\n  user can no longer access the messages.\n\nIn some cases, a change in message flags that\'s caused by another change\nmay happen a short while after the original change, rather than\nsimultaneously. For example, when messages that were unread are moved to\na channel where the user is not subscribed, the resulting change in\nmessage flags (and the corresponding `update_message_flags` event with\nflag `"read"`) may happen later than the message move itself. The delay\nin that example is typically at most a few hundred milliseconds and can\nin rare cases be minutes or longer.\n\n[message-flags]: /api/update-message-flags#available-flags\n[message-event]: /api/get-events#message\n[message-delete]: /api/get-events#delete_message\n[all-read]: /help/marking-messages-as-read#mark-messages-in-multiple-topics-and-channels-as-read\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'update_message_flags',
                            op: 'add',
                            operation: 'add',
                            flag: 'starred',
                            messages: [63],
                            all: false,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('update_message_flags'),
                          ]),
                          op: v.literal('remove'),
                          operation: v.pipe(
                            v.literal('remove'),
                            v.description(
                              'Old name for the `op` field in this event type.\n\n**Deprecated** in Zulip 4.0 (feature level 32), and\nreplaced by the `op` field.\n',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                          flag: v.pipe(
                            v.string(),
                            v.description('The [flag][message-flags] to be removed.\n'),
                          ),
                          messages: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Array containing the IDs of the messages from which the flag\nwas removed.\n',
                            ),
                          ),
                          all: v.pipe(
                            v.boolean(),
                            v.description(
                              'Will be `false` for all specified flags.\n\n**Deprecated** and will be removed in a future release.\n',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                          message_details: v.pipe(
                            v.record(
                              v.string(),
                              v.pipe(
                                v.strictObject({
                                  type: v.pipe(
                                    v.picklist(['private', 'stream']),
                                    v.description(
                                      'The type of this message. Either `"stream"` or `"private"`.\n',
                                    ),
                                  ),
                                  mentioned: v.optional(
                                    v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'A flag which indicates whether the message contains a mention\nof the user.\n\nPresent only if the message mentions the current user.\n',
                                      ),
                                    ),
                                  ),
                                  user_ids: v.optional(
                                    v.pipe(
                                      v.array(v.pipe(v.number(), v.integer())),
                                      v.description(
                                        'Present only if `type` is `private`.\n\nThe user IDs of every recipient of this direct message, excluding yourself.\nWill be the empty list for a message you had sent to only yourself.\n',
                                      ),
                                    ),
                                  ),
                                  stream_id: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Present only if `type` is `"stream"`.\n\nThe ID of the channel where the message was sent.\n',
                                      ),
                                    ),
                                  ),
                                  topic: v.optional(
                                    v.pipe(
                                      v.string(),
                                      v.description(
                                        "Present only if `type` is `\"stream\"`.\n\nName of the topic where the message was sent.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                      ),
                                    ),
                                  ),
                                  unmuted_stream_msg: v.optional(
                                    v.pipe(
                                      v.boolean(),
                                      v.description(
                                        '**Deprecated** internal implementation detail. Clients should\nignore this field as it will be removed in the future.\n',
                                      ),
                                      v.metadata({ deprecated: true }),
                                    ),
                                  ),
                                }),
                                v.description(
                                  '`{message_id}`: Object containing details about the\nmessage with the specified ID.\n',
                                ),
                              ),
                            ),
                            v.description(
                              'Only present if the specified `flag` is `"read"`.\n\nA set of data structures describing the messages that\nare being marked as unread with additional details to\nallow clients to update the `unread_msgs` data\nstructure for these messages (which may not be\notherwise known to the client).\n\n**Changes**: New in Zulip 5.0 (feature level 121). Previously,\nmarking already read messages as unread was not\nsupported by the Zulip API.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to a user when [message flags][message-flags] are\nremoved from messages.\n\nSee the description for the [`update_message_flags` op:\n`add`](/api/get-events#update_message_flags-add) event for\nmore details about these events.\n\n[message-flags]: /api/update-message-flags#available-flags\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'update_message_flags',
                            op: 'remove',
                            operation: 'remove',
                            flag: 'starred',
                            messages: [63],
                            message_details: {
                              '63': { type: 'stream', stream_id: 22, topic: 'lunch' },
                            },
                            all: false,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_group')]),
                          op: v.literal('add'),
                          group: UserGroupSchema,
                        }),
                      ),
                      v.description(
                        'Event sent to users in an organization when a [user group](/help/user-groups) is created.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'user_group',
                            op: 'add',
                            group: {
                              name: 'backend',
                              members: [12],
                              creator_id: 9,
                              date_created: 1717484476,
                              description: 'Backend team',
                              id: 2,
                              is_system_group: false,
                              can_add_members_group: 16,
                              can_join_group: 16,
                              can_leave_group: 15,
                              can_manage_group: 16,
                              can_mention_group: 11,
                              can_remove_members_group: 16,
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_group')]),
                          op: v.literal('update'),
                          group_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user group whose details have changed.\n'),
                          ),
                          data: v.pipe(
                            v.partial(
                              v.strictObject({
                                name: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The new name of the user group. Only present if the group's name changed.\n",
                                  ),
                                ),
                                description: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The new description of the group. Only present if the description\nchanged.\n',
                                  ),
                                ),
                                can_add_members_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this group. Only present if this user\ngroup permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                    ),
                                  ),
                                ]),
                                can_join_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this group. Only present if this user group\npermission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                    ),
                                  ),
                                ]),
                                can_leave_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this group. Only present if this user group\npermission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                    ),
                                  ),
                                ]),
                                can_manage_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this group][manage-user-groups]. Only present\nif this user group permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                                    ),
                                  ),
                                ]),
                                can_mention_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions]. Only present\nif this user group permission setting changed.\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                                    ),
                                  ),
                                ]),
                                can_remove_members_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this group. Only present if this\nuser group permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                    ),
                                  ),
                                ]),
                                deactivated: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Dictionary containing the changed details of the user group.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization\nwhen a property of a user group is changed.\n\nFor group deactivation and reactivation, this event\nis only sent if `include_deactivated_groups` client\ncapability is set to `true`.\n\nApart from the reactivation event described above,\nfor an already deactivated group only the event for\nrenaming the group is affected by the\n`include_deactivated_groups` client capability. It\nis not sent to clients with the capability set to\n`false`. Events for other property changes to a\ndeactivated group, such as description and permission\nsettings, are sent to every client regardless of the\n`include_deactivated_groups` client capability.\n\nThis event is also sent when deactivating or reactivating\na user for settings set to anonymous user groups which the\nuser is direct member of. When deactivating the user, event\nis only sent to users who cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when deactivating or reactivating a user.\n\nPrior to Zulip 10.0 (feature level 294), this event was sent to\nall clients when a user group was deactivated.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'user_group',
                            op: 'update',
                            group_id: 2,
                            data: {
                              description:
                                "Mention this group to get the security team's attention.",
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_group')]),
                          op: v.literal('add_members'),
                          group_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user group with new members.\n'),
                          ),
                          user_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Array containing the IDs of the users who have been added\nto the user group.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users when users have been added to a user group.\n\nThis event is also sent when reactivating a user for all the user\ngroups the reactivated user was a member of before being deactivated.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when reactivating a user.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'user_group',
                            op: 'add_members',
                            group_id: 2,
                            user_ids: [10],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_group')]),
                          op: v.literal('remove_members'),
                          group_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user group whose details have changed.\n'),
                          ),
                          user_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Array containing the IDs of the users who have been removed\nfrom the user group.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users when users have been removed from\na user group.\n\nThis event is also sent when deactivating a user, for all\nthe user groups the deactivated user is a member of, but only\nto the users who cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303),\nthis event can also be sent when deactivating a user.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'user_group',
                            op: 'remove_members',
                            group_id: 2,
                            user_ids: [10],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_group')]),
                          op: v.literal('add_subgroups'),
                          group_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user group whose details have changed.\n'),
                          ),
                          direct_subgroup_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Array containing the IDs of the subgroups that have been added\nto the user group.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nPreviously, this was called `subgroup_ids`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users when subgroups have been added to\na user group.\n\n**Changes**: New in Zulip 6.0 (feature level 127).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'user_group',
                            op: 'add_subgroups',
                            group_id: 2,
                            direct_subgroup_ids: [10],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_group')]),
                          op: v.literal('remove_subgroups'),
                          group_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user group whose details have changed.\n'),
                          ),
                          direct_subgroup_ids: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Array containing the IDs of the subgroups that have been\nremoved from the user group.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nPreviously, this was called `subgroup_ids`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users when subgroups have been removed from\na user group.\n\n**Changes**: New in Zulip 6.0 (feature level 127).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'user_group',
                            op: 'remove_subgroups',
                            group_id: 2,
                            direct_subgroup_ids: [10],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('user_group')]),
                          op: v.literal('remove'),
                          group_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the group which has been deleted.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent when a user group is deactivated but only to clients\nwith `include_deactivated_groups` client capability set to `false`.\n\n**Changes**: Prior to Zulip 10.0 (feature level 294), this\nevent was sent when a user group was deleted.\n',
                      ),
                      v.metadata({
                        examples: [{ type: 'user_group', op: 'remove', group_id: 2, id: 0 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_linkifiers')]),
                          realm_linkifiers: v.pipe(
                            v.array(
                              v.partial(
                                v.strictObject({
                                  pattern: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The [Python regular expression](https://docs.python.org/3/howto/regex.html)\nthat represents the pattern that should be linkified by this linkifier.\n',
                                    ),
                                  ),
                                  url_template: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant\nURL template to be used for linkifying matches.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                                    ),
                                  ),
                                  id: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('The ID of the linkifier.\n'),
                                  ),
                                  example_input: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
                                    ),
                                  ),
                                  reverse_template: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
                                    ),
                                  ),
                                  alternative_url_templates: v.pipe(
                                    v.array(v.string()),
                                    v.description(
                                      'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'An ordered array of dictionaries where each dictionary contains\ndetails about a single linkifier.\n\nClients should always process linkifiers in the order given;\nthis is important if the realm has linkifiers with overlapping\npatterns. The order can be modified using [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when the\nset of configured [linkifiers](/help/add-a-custom-linkifier)\nfor the organization has changed.\n\nProcessing this event is important for doing Markdown local echo\ncorrectly.\n\nClients will not receive this event unless the event queue is\nregistered with the client capability\n`{"linkifier_url_template": true}`.\nSee [`POST /register`](/api/register-queue#parameter-client_capabilities)\nfor how client capabilities can be specified.\n\n**Changes**: Before Zulip 7.0 (feature level 176), the\n`linkifier_url_template` client capability was not required. The\nrequirement was added because linkifiers were updated to contain\na URL template instead of a URL format string, which was not a\nbackwards-compatible change.\n\nNew in Zulip 4.0 (feature level 54), replacing the deprecated\n`realm_filters` event type.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_linkifiers',
                            realm_linkifiers: [
                              {
                                pattern: '#(?P<id>[123])',
                                url_template: 'https://realm.com/my_realm_filter/{id}',
                                id: 1,
                                example_input: '#1234',
                                reverse_template: '#{id}',
                                alternative_url_templates: [
                                  'https://realm.com/my_realm_filter/issue/{id}',
                                ],
                              },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_filters')]),
                          realm_filters: v.pipe(
                            v.array(
                              v.array(v.union([v.pipe(v.number(), v.integer()), v.string()])),
                            ),
                            v.description(
                              'An array of tuples, where each tuple described a linkifier. The first\nelement of the tuple was a string regex pattern which represented the\npattern to be linkified on matching, for example `"#(?P<id>[123])"`.\nThe second element was the URL format string that the pattern should be\nlinkified with. A URL format string for the above example would be\n`"https://realm.com/my_realm_filter/%(id)s"`. And the third element\nwas the ID of the realm filter.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Legacy event type that is no longer sent to clients. Previously, sent\nto all users in a Zulip organization when the set of configured\n[linkifiers](/help/add-a-custom-linkifier) for the organization was\nchanged.\n\n**Changes**: Prior to Zulip 7.0 (feature level 176), this event type\nwas sent to clients.\n\n**Deprecated** in Zulip 4.0 (feature level 54), and replaced by the\n`realm_linkifiers` event type, which has a clearer name and format.\n',
                      ),
                      v.metadata({
                        examples: [{ type: 'realm_filters', realm_filters: [], id: 0 }],
                        deprecated: true,
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('realm_playgrounds'),
                          ]),
                          realm_playgrounds: v.pipe(
                            v.array(RealmPlaygroundSchema),
                            v.description(
                              'An array of dictionaries where each dictionary contains\ndata about a single playground entry.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when the\nset of configured [code playgrounds](/help/code-blocks#code-playgrounds)\nfor the organization has changed.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_playgrounds',
                            realm_playgrounds: [
                              {
                                id: 1,
                                name: 'Python playground',
                                pygments_language: 'Python',
                                url_template: 'https://python.example.com',
                              },
                            ],
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_emoji')]),
                          op: v.literal('add'),
                          emoji: RealmEmojiSchema,
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when\na [custom emoji](/help/custom-emoji) has been added.\n\nOnly sent to clients that set the\n`individual_emoji_changes` client capability.\n\n**Changes**: New in Zulip 12.0 (feature level 491),\nreplacing half of the functionality of the\n`realm_emoji/update` event.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_emoji',
                            op: 'add',
                            emoji: {
                              id: '2',
                              name: 'my_emoji',
                              source_url: '/user_avatars/2/emoji/images/2.png',
                              still_url: null,
                              deactivated: false,
                              author_id: 11,
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.strictObject({
                        id: EventIdSchemaSchema,
                        type: v.intersect([EventTypeSchemaSchema, v.literal('realm_emoji')]),
                        op: v.literal('update_one'),
                        emoji_id: v.pipe(
                          v.string(),
                          v.description('The ID of the custom emoji being updated.\n'),
                        ),
                        data: v.pipe(
                          v.partial(
                            v.strictObject({
                              deactivated: v.pipe(
                                v.boolean(),
                                v.description('Whether the custom emoji has been deactivated.\n'),
                              ),
                            }),
                          ),
                          v.description(
                            'And object containing the properties that have changed.\n',
                          ),
                        ),
                      }),
                      v.description(
                        'Event sent to all users in a Zulip organization when\na property of a [custom emoji](/help/custom-emoji) has\nbeen changed. Only the fields being updated are included\nin the event.\n\nCurrently, the only property that can be updated is\n`deactivated`, but this may be extended in the future.\n\nOnly sent to clients that set the\n`individual_emoji_changes` client capability.\n\n**Changes**: New in Zulip 12.0 (feature level 491),\nreplacing half of the functionality of the\n`realm_emoji/update` event.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_emoji',
                            op: 'update_one',
                            emoji_id: '2',
                            data: { deactivated: true },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_emoji')]),
                          op: v.literal('update'),
                          realm_emoji: v.pipe(
                            v.record(v.string(), RealmEmojiSchema),
                            v.description(
                              'An object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when\na [custom emoji](/help/custom-emoji) has been updated,\ntypically when a new emoji has been added or an old one\nhas been deactivated. The event contains all custom emoji\nconfigured for the organization, not just the updated\ncustom emoji.\n\nThis legacy event is sent to clients that do not set\nthe `individual_emoji_changes` client capability.\n\n**Changes**: Before Zulip 12.0 (feature level\n491), this was the only format of\n`realm_emoji` event sent. Clients should set the\n`individual_emoji_changes` capability and handle\n`realm_emoji/add` and `realm_emoji/edit` events\ninstead.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_emoji',
                            op: 'update',
                            realm_emoji: {
                              '1': {
                                id: '1',
                                name: 'green_tick',
                                source_url: '/user_avatars/2/emoji/images/1.png',
                                deactivated: false,
                                author_id: 11,
                              },
                              '2': {
                                id: '2',
                                name: 'my_emoji',
                                source_url: '/user_avatars/2/emoji/images/2.png',
                                deactivated: true,
                                author_id: 11,
                              },
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_domains')]),
                          op: v.literal('add'),
                          realm_domain: v.intersect([
                            RealmDomainSchema,
                            v.pipe(
                              v.any(),
                              v.description(
                                'Object containing details of the newly added domain.\n',
                              ),
                            ),
                          ]),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when a new domain has been\nadded to the set of [allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_domains',
                            op: 'add',
                            realm_domain: { domain: 'zulip.org', allow_subdomains: false },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_domains')]),
                          op: v.literal('change'),
                          realm_domain: v.intersect([
                            RealmDomainSchema,
                            v.pipe(
                              v.any(),
                              v.description('Object containing details of the edited domain.\n'),
                            ),
                          ]),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when the set of\n[allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions)\nhas changed.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_domains',
                            op: 'change',
                            realm_domain: { domain: 'zulip.org', allow_subdomains: true },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_domains')]),
                          op: v.literal('remove'),
                          domain: v.pipe(v.string(), v.description('The domain to be removed.\n')),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when a domain has been\nremoved from the set of [allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions).\n',
                      ),
                      v.metadata({
                        examples: [
                          { type: 'realm_domains', op: 'remove', domain: 'zulip.org', id: 0 },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_export')]),
                          exports: v.pipe(
                            v.array(RealmExportSchema),
                            v.description(
                              'An array of dictionaries where each dictionary contains\ndetails about a data export of the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 304), `export_type`\nparameter was not present as only public data export was supported via API.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to organization administrators when the\nstatus of a public or standard\n[data export](/help/export-your-organization)\nin the organization changes.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_export',
                            exports: [
                              {
                                id: 107,
                                export_time: 1594825443.656797,
                                acting_user_id: 10,
                                export_url: null,
                                deleted_timestamp: null,
                                failed_timestamp: 1594825444.436336,
                                pending: false,
                                export_from_prior_server: false,
                                export_type: 'public',
                              },
                            ],
                            id: 1,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('realm_export_consent'),
                          ]),
                          user_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the user whose setting was changed.\n'),
                          ),
                          consented: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the user has consented for their private data export.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to administrators when the [data export\nconsent][help-export-consent] status for a user changes, whether due\nto a user changing their consent preferences or a user being created\nor reactivated (since user creation/activation events do not contain\nthese data).\n\n[help-export-consent]: /help/export-your-organization#configure-whether-administrators-can-export-your-private-data\n\n**Changes**: New in Zulip 10.0 (feature level 312). Previously,\nthere was not event available to administrators with these data.\n',
                      ),
                      v.metadata({
                        examples: [{ type: 'realm_export_consent', user_id: 1, consented: true }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_bot')]),
                          op: v.literal('add'),
                          bot: BotSchema,
                        }),
                      ),
                      v.description(
                        'Event sent to users who can administer a newly created bot\nuser. Clients will also receive a `realm_user` event that\ncontains basic details (but not the API key).\n\nThe `realm_user` events are sufficient for clients that\nonly need to interact with the bot; this `realm_bot` event\ntype is relevant only for administering bots.\n\nOnly organization administrators and the user who owns the bot will\nreceive this event.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_bot',
                            op: 'add',
                            bot: {
                              user_id: 36,
                              default_sending_stream: null,
                              default_events_register_stream: null,
                              default_all_public_streams: false,
                              services: [],
                            },
                            id: 1,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_bot')]),
                          op: v.literal('update'),
                          bot: v.intersect([
                            v.pipe(
                              v.any(),
                              v.description(
                                'Object containing details about the changed bot.\nIt contains two properties: the user ID of the bot and\nthe property to be changed. The changed property is one\nof the remaining properties listed below.\n',
                              ),
                            ),
                            BasicBotSchema,
                          ]),
                        }),
                      ),
                      v.description(
                        "Event sent to users who can administer a bot user when the bot is\nconfigured. Clients may also receive a `realm_user` event that\nfor changes in public data about the bot (name, etc.).\n\nThe `realm_user` events are sufficient for clients that\nonly need to interact with the bot; this `realm_bot` event\ntype is relevant only for administering bots.\n\nOnly organization administrators and the user who owns the bot will\nreceive this event.\n\n**Changes**: Starting from Zulip 12.0 (feature level 474),\nthis event is not sent when updating bot's avatar, email, name or\nowner and also when reactivating or deactivating a bot.\n\nStarting from Zulip 12.0 (feature level 474), this event is\nno longer sent when a bot's API key is regenerated. Clients now\nuse [`GET /bots/{bot_id}/api_key`](/api/get-bot-api-key) to get\napi key for the bot.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_bot',
                            op: 'update',
                            bot: {
                              user_id: 37,
                              services: [
                                {
                                  base_url: 'http://hostname.domain2.com',
                                  interface: 2,
                                  token: 'grr8I2APXRmVL0FRTMRYAE4DRPQ5Wlaw',
                                },
                              ],
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_bot')]),
                          op: v.literal('remove'),
                          bot: v.pipe(
                            v.partial(
                              v.strictObject({
                                user_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('The user ID of the deactivated bot.\n'),
                                ),
                                full_name: v.pipe(
                                  v.string(),
                                  v.description('The full name of the deactivated bot.\n'),
                                ),
                              }),
                            ),
                            v.description('Object containing details about the deactivated bot.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users when a bot has been deactivated.\n\n**Changes**: Deprecated and no longer sent since Zulip 8.0 (feature level 222).\n\nPreviously, this event was sent to all users in a Zulip organization when a\nbot was deactivated.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_bot',
                            op: 'remove',
                            bot: { user_id: 35, full_name: 'Foo Bot' },
                            id: 1,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm_bot')]),
                          op: v.literal('delete'),
                          bot: v.pipe(
                            v.partial(
                              v.strictObject({
                                user_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('The user ID of the bot.\n'),
                                ),
                              }),
                            ),
                            v.description('Object containing details about the bot.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to the previous owner of a bot when the bot's\nowner is changed, unless the previous owner is an\norganization administrator or is deactivated.\n",
                      ),
                      v.metadata({
                        examples: [
                          { type: 'realm_bot', op: 'delete', bot: { user_id: 35 }, id: 1 },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm')]),
                          op: v.literal('update'),
                          property: v.pipe(
                            v.string(),
                            v.description('The name of the property that was changed.\n'),
                          ),
                          value: v.pipe(
                            v.union([
                              v.string(),
                              v.boolean(),
                              v.nullable(v.pipe(v.number(), v.integer())),
                            ]),
                            v.description('The new value of the property.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        'The simpler of two possible event types sent to all users\nin a Zulip organization when the configuration of the\norganization (realm) has changed.\n\nOften individual settings are migrated from this format to\nthe [realm/update_dict](#realm-update_dict) event format when additional realm\nsettings are added whose values are coupled to each other\nin some way. The specific values supported by this event\ntype are documented in the [realm/update_dict](#realm-update_dict)\ndocumentation.\n\nA correct client implementation should convert these\nevents into the corresponding [realm/update_dict](#realm-update_dict)\nevent and then process that.\n\n**Changes**: Removed the `rendered_description` property in\nZulip 12.0 (feature level 464). It had been briefly present only\nsince feature level 462 and can be safely ignored by all clients.\n\nRemoved `extra_data` optional property in Zulip 10.0 (feature level 306).\nThe `extra_data` used to include an `upload_quota` field when changed\nproperty was `plan_type`. The server now sends a standard\n`realm/update_dict` event for plan changes.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm',
                            op: 'update',
                            property: 'disallow_disposable_email_addresses',
                            value: false,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm')]),
                          op: v.literal('deactivated'),
                          realm_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the deactivated realm.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when the\norganization (realm) is deactivated. Its main purpose is to\nflush active longpolling connections so clients can immediately\nshow the organization as deactivated.\n\nClients cannot rely on receiving this event, because they will\nno longer be able to authenticate to the Zulip API due to the\ndeactivation, and thus can miss it if they did not have an active\nlongpolling connection at the moment of deactivation.\n\nCorrect handling of realm deactivations requires that clients\nparse authentication errors from GET /events; if that is done\ncorrectly, the client can ignore this event type and rely on its\nhandling of the `GET /events` request it will do immediately\nafter processing this batch of events.\n',
                      ),
                      v.metadata({
                        examples: [{ type: 'realm', op: 'deactivated', realm_id: 2, id: 0 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('restart')]),
                          zulip_version: v.pipe(
                            v.string(),
                            v.description(
                              'The Zulip version number, in the format where this appears\nin the [server_settings](/api/get-server-settings) and\n[register](/api/register-queue) responses.\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
                            ),
                          ),
                          zulip_merge_base: v.pipe(
                            v.string(),
                            v.description(
                              'The Zulip merge base number, in the format where this appears\nin the [server_settings](/api/get-server-settings) and\n[register](/api/register-queue) responses.\n\n**Changes**: New in Zulip 5.0 (feature level 88).\n',
                            ),
                          ),
                          zulip_feature_level: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              "The [Zulip feature level](/api/changelog) of the server\nafter the restart.\n\nClients should use this to update their tracking of the\nserver's capabilities, and may choose to refetch their state\nand create a new event queue when the API feature level has\nchanged in a way that the client finds significant. Clients\nchoosing to do so must implement a random delay strategy to\nspread such restarts over 5 or more minutes to avoid creating\na synchronized thundering herd effect.\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n",
                            ),
                          ),
                          server_generation: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The timestamp at which the server started.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to all the users whenever the Zulip server restarts.\n\nSpecifically, this event is sent whenever the Tornado process\nfor the user is restarted; in particular, this will always happen\nwhen the Zulip server is upgraded.\n\nClients should use this event to update their tracking of the\nserver's capabilities, and to decide if they wish to get a new\nevent queue after a server upgrade. Clients doing so must\nimplement a random delay strategy to spread such restarts over 5\nminutes or more to avoid creating a synchronized thundering herd\neffect.\n\n**Changes**: Removed the `immediate` flag, which was only used by\nweb clients in development, in Zulip 9.0 (feature level 240).\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            id: 0,
                            server_generation: 1619334181,
                            type: 'restart',
                            zulip_feature_level: 57,
                            zulip_version: '5.0-dev-1650-gc3fd37755f',
                            zulip_merge_base: '5.0-dev-1646-gea6b21cd8c',
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('web_reload_client'),
                          ]),
                          immediate: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the client should fetch a new event queue immediately,\nrather than using a backoff strategy to avoid thundering herds.\nA Zulip development server uses this parameter to reload\nclients immediately.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'An event which signals the official Zulip web/desktop app to update,\nby reloading the page and fetching a new queue; this will generally\nfollow a `restart` event. Clients which do not obtain their code\nfrom the server (e.g. mobile and terminal clients, which store their\ncode locally) should ignore this event.\n\nClients choosing to reload the application must implement a random\ndelay strategy to spread such restarts over 5 or more minutes to\navoid creating a synchronized thundering herd effect.\n\n**Changes**: New in Zulip 9.0 (feature level 240).\n',
                      ),
                      v.metadata({
                        examples: [{ id: 0, type: 'web_reload_client', immediate: true }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('realm')]),
                          op: v.literal('update_dict'),
                          property: v.pipe(
                            v.string(),
                            v.description(
                              'Always `"default"`. Present for backwards-compatibility with older\nclients that predate the `update_dict` event style.\n\n**Deprecated** and will be removed in a future release.\n',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                          data: v.pipe(
                            v.partial(
                              v.strictObject({
                                allow_message_editing: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    "Whether this organization's [message edit policy][config-message-editing]\nallows editing the content of messages.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n",
                                  ),
                                ),
                                authentication_methods: v.pipe(
                                  v.record(v.string(), RealmAuthenticationMethodSchema),
                                  v.description(
                                    'Dictionary of authentication method keys mapped to dictionaries that\ndescribe the properties of the named authentication method for the\norganization - its enabled status and availability for use by the\norganization.\n\nClients should use this to implement server-settings UI to change which\nmethods are enabled for the organization. For authentication UI itself,\nclients should use the pre-authentication metadata returned by\n[`GET /server_settings`](/api/get-server-settings).\n\n**Changes**: In Zulip 9.0 (feature level 243), the values in this\ndictionary were changed. Previously, the values were a simple boolean\nindicating whether the backend is enabled or not.\n',
                                  ),
                                ),
                                can_access_all_users_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to access all users in the\norganization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 225).\n',
                                    ),
                                  ),
                                ]),
                                can_create_groups: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create user\ngroups in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 299). Previously\n`user_group_edit_policy` field used to control the permission\nto create user groups.\n',
                                    ),
                                  ),
                                ]),
                                can_create_bots_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create all types of bot users\nin the organization. See also `can_create_write_only_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                                    ),
                                  ),
                                ]),
                                can_create_write_only_bots_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create bot users that\ncan only send messages in the organization, i.e. incoming webhooks,\nin addition to the users who are present in `can_create_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                                    ),
                                  ),
                                ]),
                                can_create_public_channel_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create public\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 264). Previously\n`realm_create_public_stream_policy` field used to control the\npermission to create public channels.\n',
                                    ),
                                  ),
                                ]),
                                can_create_private_channel_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create private\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 266). Previously\n`realm_create_private_stream_policy` field used to control the\npermission to create private channels.\n',
                                    ),
                                  ),
                                ]),
                                can_create_web_public_channel_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create web-public\nchannels in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 280). Previously\n`realm_create_web_public_stream_policy` field used to control\nthe permission to create web-public channels.\n',
                                    ),
                                  ),
                                ]),
                                can_add_custom_emoji_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add custom emoji in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 307). Previously, this\npermission was controlled by the enum `add_custom_emoji_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n\nBefore Zulip 5.0 (feature level 85), the `realm_add_emoji_by_admins_only`\nboolean setting controlled this permission; `true` corresponded to `Admins`,\nand `false` to `Everyone`.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_add_subscribers_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add subscribers to channels in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 341). Previously, this\npermission was controlled by the enum `invite_to_stream_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_delete_any_message_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete any message in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 281). Previously, this\npermission was limited to administrators only and was uneditable.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_delete_own_message_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete messages that they have sent in the\norganization.\n\n**Changes**: New in Zulip 10.0 (feature level 291). Previously, this\npermission was controlled by the enum `delete_own_message_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone.\n\nBefore Zulip 5.0 (feature level 101), the `allow_message_deleting` boolean\nsetting controlled this permission; `true` corresponded to `Everyone`, and\n`false` to `Admins`.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_set_delete_message_policy_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `can_delete_any_message_group`\nand `can_delete_own_message_group` permission settings. Note that the user\nmust be a member of both this group and the `can_administer_channel_group`\nof the channel whose message delete settings they want to change.\n\nOrganization administrators can always change these settings of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407).\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_set_topics_policy_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `topics_policy` setting. Note that\nthe user must be a member of both this group and the `can_administer_channel_group`\nof the channel whose `topics_policy` they want to change.\n\nOrganization administrators can always change the `topics_policy` setting of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 392).\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_invite_users_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to send email invitations for inviting other users\nto the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 321). Previously, this\npermission was controlled by the enum `invite_to_realm_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nBefore Zulip 4.0 (feature level 50), the `invite_by_admins_only` boolean\nsetting controlled this permission; `true` corresponded to `Admins`, and\n`false` to `Members`.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_mention_many_users_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to use wildcard mentions in large channels.\n\nAll users will receive a warning/reminder when using mentions in large\nchannels, even when permitted to do so.\n\n**Changes**: New in Zulip 10.0 (feature level 352). Previously, this\npermission was controlled by the enum `wildcard_mention_policy`.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_move_messages_between_channels_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one channel to another\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 310). Previously, this\npermission was controlled by the enum `move_messages_between_streams_policy`.\nValues were 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`move_messages_between_streams_policy` enum.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_move_messages_between_topics_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one topic to another\nwithin a channel in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 316). Previously, this\npermission was controlled by the enum `edit_topic_policy`. Values were\n1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`edit_topic_policy` enum.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_resolve_topics_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to [resolve topics](/help/resolve-a-topic)\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 367). Previously, permission to\nresolve topics was controlled by the more general\ncan_move_messages_between_topics_group permission for moving messages.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_manage_all_groups: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values)\ndefining the set of users who have permission to\nadminister all existing groups in this organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 305), only users who\nwere a member of the group or had the moderator role or above could\nexercise the permission on a given group.\n\nNew in Zulip 10.0 (feature level 299). Previously the\n`user_group_edit_policy` field controlled the permission\nto manage user groups. Valid values were as follows:\n\n- 1 = All members can create and edit user groups\n- 2 = Only organization administrators can create and edit\n  user groups\n- 3 = Only [full members][calc-full-member] can create and\n  edit user groups.\n- 4 = Only organization administrators and moderators can\n  create and edit user groups.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                                    ),
                                  ),
                                ]),
                                can_manage_billing_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to manage plans and billing in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 363). Previously, only owners\nand users with `is_billing_admin` property set to `true` were allowed to\nmanage plans and billing.\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                can_summarize_topics_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to use AI summarization.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                                    ),
                                  ),
                                ]),
                                create_multiuse_invite_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to create [reusable invitation\nlinks](/help/invite-new-users#create-a-reusable-invitation-link)\nto the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 209).\n',
                                    ),
                                  ),
                                ]),
                                default_avatar_source: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The avatar data source type for new users.\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n\nNote that "U" is not a supported value here, since there is\nno such thing as a "default" user-uploaded avatar.\n\n**Changes**: New in Zulip 12.0 (feature level 456).\n',
                                  ),
                                ),
                                default_code_block_language: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The default pygments language code to be used for code blocks in this\norganization. If an empty string, no default has been set.\n\n**Changes**: Prior to Zulip 8.0 (feature level 195), a server bug meant\nthat both `null` and an empty string could represent that no default was\nset for this realm setting in the [`POST /register`](/api/register-queue)\nresponse. The documentation for both that endpoint and this event\nincorrectly stated that the only representation for no default language\nwas `null`. This event in fact uses the empty string to indicate that no\ndefault has been set in all server versions.\n',
                                  ),
                                ),
                                default_language: v.pipe(
                                  v.string(),
                                  v.description('The default language for the organization.\n'),
                                ),
                                description: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The description of the organization, used on login and registration pages.\n',
                                  ),
                                ),
                                digest_emails_enabled: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the organization has enabled [weekly digest emails](/help/digest-emails).\n',
                                  ),
                                ),
                                digest_weekday: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The day of the week when the organization will send\nits weekly digest email to inactive users.\n',
                                  ),
                                ),
                                direct_message_initiator_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to start a new direct message conversation\ninvolving other non-bot users. Users who are outside this group and attempt\nto send the first direct message to a given collection of recipient users\nwill receive an error, unless all other recipients are bots or the sender.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                direct_message_permission_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to fully use direct messages. Users outside\nthis group can only send direct messages to conversations where all the\nrecipients are in this group, are bots, or are the sender, ensuring that\nevery direct message conversation will be visible to at least one user in\nthis group.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                disallow_disposable_email_addresses: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the organization disallows disposable email\naddresses.\n',
                                  ),
                                ),
                                email_changes_disabled: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether users are allowed to change their own email address in this\norganization. This is typically disabled for organizations that\nsynchronize accounts from LDAP or a similar corporate database.\n',
                                  ),
                                ),
                                enable_read_receipts: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    "Whether read receipts is enabled in the organization or not.\n\nIf disabled, read receipt data will be unavailable to clients, regardless\nof individual users' personal read receipt settings. See also the\n`send_read_receipts` setting within `realm_user_settings_defaults`.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
                                  ),
                                ),
                                emails_restricted_to_domains: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether [new users joining](/help/restrict-account-creation#configuring-email-domain-restrictions)\nthis organization are required to have an email\naddress in one of the `realm_domains` configured for the organization.\n',
                                  ),
                                ),
                                enable_guest_user_dm_warning: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether clients should show a warning when a user is composing\na DM to a guest user in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 348).\n',
                                  ),
                                ),
                                enable_guest_user_indicator: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether clients should display "(guest)" after the names of\nguest users to prominently highlight their status.\n\n**Changes**: New in Zulip 8.0 (feature level 216).\n',
                                  ),
                                ),
                                enable_spectator_access: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether web-public channels are enabled in this organization.\n\nCan only be enabled if the `WEB_PUBLIC_STREAMS_ENABLED`\n[server setting][server-settings] is enabled on the Zulip\nserver. See also the `can_create_web_public_channel_group`\nrealm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n\n**Changes**: New in Zulip 5.0 (feature level 109).\n',
                                  ),
                                ),
                                gif_rating_policy: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Maximum rating of the GIFs that will be retrieved by the\nGIPHY and Tenor integrations in this organization.\n\n**Changes**: Before Zulip 12.0 (feature level 453),\nthis was called `giphy_rating`.\n\nBefore Zulip 12.0 (feature level 442), this was only used\nfor the Giphy integration.\n\nNew in Zulip 4.0 (feature level 55).\n',
                                  ),
                                ),
                                icon_source: v.pipe(
                                  v.string(),
                                  v.description(
                                    'String indicating whether the organization\'s\n[profile icon](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the organization\'s icon.\n\n- "G" means generated by Gravatar (the default).\n- "U" means uploaded by an organization administrator.\n',
                                  ),
                                ),
                                icon_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The URL of the organization's [profile icon](/help/create-your-organization-profile).\n",
                                  ),
                                ),
                                media_preview_size: v.pipe(
                                  v.union([v.literal(100), v.literal(150), v.literal(200)]),
                                  v.description(
                                    "The organization's policy for the size of image and video\nthumbnails in messages, expressed as a percentage of the\ndefault height. Currently, only certain values are permitted.\n\n- `100`: 100% height (the default).\n- `150`: 150% height.\n- `200`: 200% height.\n\n**Changes**: New in Zulip 12.0 (feature level 469).\n",
                                  ),
                                ),
                                inline_image_preview: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether this organization has been configured to enable\n[previews of linked images](/help/image-video-and-website-previews).\n',
                                  ),
                                ),
                                inline_url_embed_preview: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether this organization has been configured to enable\n[previews of linked websites](/help/image-video-and-website-previews).\n',
                                  ),
                                ),
                                invite_required: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether an invitation is required to join this organization.\n',
                                  ),
                                ),
                                jitsi_server_url: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    "The URL of the custom Jitsi Meet server configured in this organization's\nsettings.\n\n`null`, the default, means that the organization is using the server-level\nconfiguration, `server_jitsi_server_url`.\n\n**Changes**: New in Zulip 8.0 (feature level 212). Previously, this was only\navailable as a server-level configuration, and required a server restart to\nchange.\n",
                                  ),
                                ),
                                logo_source: v.pipe(
                                  v.string(),
                                  v.description(
                                    'String indicating whether the organization\'s\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                                  ),
                                ),
                                logo_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The URL of the organization's wide logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                                  ),
                                ),
                                topics_policy: v.pipe(
                                  v.picklist(['allow_empty_topic', 'disable_empty_topic']),
                                  v.description(
                                    'The organization\'s default policy for sending channel messages to the\n[empty "general chat" topic](/help/general-chat-topic).\n\n- `"allow_empty_topic"`: Channel messages can be sent to the empty topic.\n- `"disable_empty_topic"`: Channel messages cannot be sent to the empty topic.\n\n**Changes**: New in Zulip 11.0 (feature level 392). Previously, this was\ncontrolled by the boolean realm `mandatory_topics` setting, which is now\ndeprecated.\n',
                                  ),
                                ),
                                mandatory_topics: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether [topics are required](/help/require-topics) for messages in this\norganization.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 392). This is now\ncontrolled by the realm `topics_policy` setting.\n',
                                  ),
                                  v.metadata({ deprecated: true }),
                                ),
                                max_file_upload_size_mib: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The new maximum file size that can be uploaded to this Zulip organization.\n\n**Changes**: New in Zulip 10.0 (feature level 306). Previously, this field of\nthe core state did not support being updated via the events system, as it was\ntypically hardcoded for a given Zulip installation.\n',
                                  ),
                                ),
                                message_content_allowed_in_email_notifications: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether notification emails in this organization are allowed to\ncontain Zulip the message content, or simply indicate that a new\nmessage was sent.\n',
                                  ),
                                ),
                                message_content_delete_limit_seconds: v.pipe(
                                  v.nullable(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    "Messages sent more than this many seconds ago cannot be deleted\nwith this organization's\n[message deletion policy](/help/restrict-message-editing-and-deletion).\n\nWill not be 0. A `null` value means no limit: messages can be deleted\nregardless of how long ago they were sent.\n\n**Changes**: No limit was represented using the\nspecial value `0` before Zulip 5.0 (feature level 100).\n",
                                  ),
                                ),
                                message_content_edit_limit_seconds: v.pipe(
                                  v.nullable(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    "Messages sent more than this many seconds ago cannot be edited\nwith this organization's\n[message edit policy](/help/restrict-message-editing-and-deletion).\n\nWill not be `0`. A `null` value means no limit, so messages can be edited\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: Before Zulip 6.0 (feature level 138), no limit was\nrepresented using the special value `0`.\n",
                                  ),
                                ),
                                message_edit_history_visibility_policy: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Which type of message edit history is configured to allow users to\naccess [message edit history](/help/view-a-messages-edit-history).\n\n- "all" = All edit history is visible.\n- "moves" = Only moves are visible.\n- "none" = No edit history is visible.\n\n**Changes**: New in Zulip 10.0 (feature level 358), replacing the previous\n`allow_edit_history` boolean setting; `true` corresponds to `all`,\nand `false` to `none`.\n',
                                  ),
                                ),
                                moderation_request_channel_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The ID of the private channel to which messages flagged by users for\nmoderation are sent. Moderators can use this channel to review and\nact on reported content.\n\nWill be `-1` if moderation requests are disabled.\n\nClients should check whether moderation requests are disabled to\ndetermine whether to present a "report message" feature in their UI\nwithin a given organization.\n\n**Changes**: New in Zulip 10.0 (feature level 331). Previously,\nno "report message" features existed in Zulip.\n',
                                  ),
                                ),
                                move_messages_within_stream_limit_seconds: v.pipe(
                                  v.nullable(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    "Messages sent more than this many seconds ago cannot be moved within a\nchannel to another topic by users who have permission to do so based on this\norganization's [topic edit policy](/help/restrict-moving-messages). This\nsetting does not affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so message topics can be\nedited regardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, this time\nlimit was always 72 hours for users who were not administrators or\nmoderators.\n",
                                  ),
                                ),
                                move_messages_between_streams_limit_seconds: v.pipe(
                                  v.nullable(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    "Messages sent more than this many seconds ago cannot be moved between\nchannels by users who have permission to do so based on this organization's\n[message move policy](/help/restrict-moving-messages). This setting does\nnot affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so messages can be moved\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, there was\nno time limit for moving messages between channels for users with permission\nto do so.\n",
                                  ),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The name of the organization, used in login pages etc.\n',
                                  ),
                                ),
                                name_changes_disabled: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates whether users are\n[allowed to change](/help/restrict-name-and-email-changes) their name\nvia the Zulip UI in this organization. Typically disabled\nin organizations syncing this type of account information from\nan external user database like LDAP.\n',
                                  ),
                                ),
                                night_logo_source: v.pipe(
                                  v.string(),
                                  v.description(
                                    'String indicating whether the organization\'s dark theme\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                                  ),
                                ),
                                night_logo_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The URL of the organization's dark theme wide-format logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                                  ),
                                ),
                                new_stream_announcements_stream_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The ID of the channel to which automated messages announcing the\n[creation of new channels][new-channel-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-channel-announce]: /help/configure-automated-notices#new-channel-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed `notifications_stream_id`\nto `new_stream_announcements_stream_id`.\n',
                                  ),
                                ),
                                org_type: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The [organization type](/help/organization-type)\nfor the realm.\n\n- 0 = Unspecified\n- 10 = Business\n- 20 = Open-source project\n- 30 = Education (non-profit)\n- 35 = Education (for-profit)\n- 40 = Research\n- 50 = Event or conference\n- 60 = Non-profit (registered)\n- 70 = Government\n- 80 = Political group\n- 90 = Community\n- 100 = Personal\n- 1000 = Other\n\n**Changes**: New in Zulip 6.0 (feature level 128).\n',
                                  ),
                                ),
                                plan_type: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The plan type of the organization.\n\n- 1 = Self-hosted organization (SELF_HOSTED)\n- 2 = Zulip Cloud free plan (LIMITED)\n- 3 = Zulip Cloud Standard plan (STANDARD)\n- 4 = Zulip Cloud Standard plan, sponsored for free (STANDARD_FREE)\n',
                                  ),
                                ),
                                presence_disabled: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether online presence of other users is shown in this\norganization.\n',
                                  ),
                                ),
                                push_notifications_enabled: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether push notifications are enabled for this organization. Typically\n`true` for Zulip Cloud and self-hosted realms that have a valid\nregistration for the [Mobile push notifications\nservice](https://zulip.readthedocs.io/en/latest/production/mobile-push-notifications.html),\nand `false` for self-hosted servers that do not.\n\n**Changes**: New in Zulip 8.0 (feature level 231).\nPreviously, this value was never updated via events.\n',
                                  ),
                                ),
                                push_notifications_enabled_end_timestamp: v.pipe(
                                  v.nullable(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    "If the server expects the realm's push notifications access to end at a\ndefinite time in the future, the time at which this is expected to happen.\nMobile clients should use this field to display warnings to users when the\nindicated timestamp is near.\n\n**Changes**: New in Zulip 8.0 (feature level 231).\n",
                                  ),
                                ),
                                rendered_description: v.pipe(
                                  v.string(),
                                  v.description(
                                    "Note: Only present if the changed property was `description`.\n\nThe organization description rendered as HTML, intended to\nbe used when displaying the organization description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n\n**Changes**: New in Zulip 12.0 (feature level 464). Previously\nin feature levels 462-463, an `update` event had been sent\nwhen updating the realm's `description`.\n",
                                  ),
                                ),
                                require_e2ee_push_notifications: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether this realm is configured to disallow sending mobile\npush notifications through the legacy mobile push\nnotifications APIs. The new API uses end-to-end encryption\nto protect message content and metadata from being\naccessible to the push bouncer service, APNs, and FCM.\nClients that support the new E2EE API will use it\nautomatically regardless of this setting.\n\nIf `true`, legacy mobile push notifications will not be\nsent. Only updated version of clients (which support E2EE\npush notifications) will receive push notifications.\n\n**Changes**: In Zulip 12.1 (feature levels 500-501, and 504+), this\nsetting now completely disables legacy push notifications\nrather than sending them with redacted content.\n\nNew in Zulip 11.0 (feature level 409). Previously,\nthis behavior was available only via the\n`PUSH_NOTIFICATION_REDACT_CONTENT` global server setting.\n',
                                  ),
                                ),
                                require_unique_names: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates whether the organization is configured to require users to have\nunique full names. If true, the server will reject attempts to create a\nnew user, or change the name of an existing user, where doing so would\nlead to two users whose names are identical modulo case and unicode\nnormalization.\n\n**Changes**: New in Zulip 9.0 (feature level 246). Previously, the Zulip\nserver could not be configured to enforce unique names.\n',
                                  ),
                                ),
                                send_channel_events_messages: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates whether channel event messages are sent in this organization.\n\n**Changes**: New in Zulip 12.0 (feature level 434). Previously,\nchannel events were sent unconditionally.\n',
                                  ),
                                ),
                                send_welcome_emails: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether or not this organization is configured to send the standard Zulip\n[welcome emails](/help/disable-welcome-emails) to new users joining the organization.\n',
                                  ),
                                ),
                                signup_announcements_stream_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The ID of the channel to which automated messages announcing\nthat [new users have joined the organization][new-user-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-user-announce]: /help/configure-automated-notices#new-user-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed\n`signup_notifications_stream_id` to `signup_announcements_stream_id`.\n',
                                  ),
                                ),
                                upload_quota_mib: v.pipe(
                                  v.nullable(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    'The new upload quota for the Zulip organization.\n\nIf `null`, there is no limit.\n\n**Changes**: New in Zulip 10.0 (feature level 306). Previously,\nthis was present changed via an `upload_quota` field in `extra_data` property\nof [realm/update](#realm-update) event format for `plan_type` events.\n',
                                  ),
                                ),
                                video_chat_provider: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The configured [video call provider](/help/configure-call-provider) for the\norganization.\n\n- 0 = None\n- 1 = Jitsi Meet\n- 3 = Zoom (User OAuth integration)\n- 4 = BigBlueButton\n- 5 = Zoom (Server to Server OAuth integration)\n- 6 = Constructor Groups\n- 7 = Nextcloud Talk\n- 8 = Webex (User OAuth integration)\n- 9 = Google Meet (User OAuth integration)\n\nNote that only one of the [Zoom integrations][zoom-video-calls] can\nbe configured on a Zulip server.\n\nOnly the configured video call provider will successfully create calls\neven if other [call integrations][video-calls-production] are configured\non the server.\n\n**Changes**: In Zulip 13.0 (feature level 514),\nadded the Google Meet option.\n\nIn Zulip 12.0 (feature level 493),\nadded the Webex OAuth option.\n\nIn Zulip 12.0 (feature level 465), added the\nNextcloud Talk option.\n\nIn Zulip 12.0 (feature level 460), added the\nConstructor Groups option.\n\nIn Zulip 10.0 (feature level 353), added the Zoom Server\nto Server OAuth option.\n\nIn Zulip 3.0 (feature level 1), added the None option\nto disable video call UI.\n\n[zoom-video-calls]: https://zulip.readthedocs.io/en/latest/production/video-calls.html#zoom\n[video-calls-production]: https://zulip.readthedocs.io/en/latest/production/video-calls.html\n',
                                  ),
                                ),
                                waiting_period_threshold: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Members whose accounts have been created at least this many days ago\nwill be treated as [full members][calc-full-member]\nfor the purpose of settings that restrict access to new members.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                                  ),
                                ),
                                want_advertise_in_communities_directory: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the organization has given permission to be advertised in the\nZulip [communities directory](/help/communities-directory).\n\n**Changes**: New in Zulip 6.0 (feature level 129).\n',
                                  ),
                                ),
                                welcome_message_custom_text: v.pipe(
                                  v.string(),
                                  v.description(
                                    "This organization's configured custom message for Welcome Bot\nto send to new user accounts, in Zulip Markdown format.\n\nMaximum length is 8000 Unicode code points.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
                                  ),
                                ),
                                workplace_users_group: v.intersect([
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who will be considered as workplace users for billing.\n\n**Changes**: New in Zulip 12.0 (feature level 477).\n',
                                    ),
                                  ),
                                  GroupSettingValueSchema,
                                ]),
                                zulip_update_announcements_stream_id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The ID of the channel to which automated messages announcing\nnew features or other end-user updates about the Zulip software are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n**Changes**: New in Zulip 9.0 (feature level 242).\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'An object containing the properties that have changed.\n\n**Changes**: In Zulip 10.0 (feature level 316), `edit_topic_policy`\nproperty was removed and replaced by `can_move_messages_between_topics_group`\nrealm setting.\n\nIn Zulip 7.0 (feature level 183), the\n`community_topic_editing_limit_seconds` property was removed.\nIt was documented as potentially returned as a changed property\nin this event, but in fact it was only ever returned in the\n[`POST /register`](/api/register-queue) response.\n\nBefore Zulip 6.0 (feature level 150), on changing any of\n`allow_message_editing`, `message_content_edit_limit_seconds`, or\n`edit_topic_policy` settings, this object included all the three settings\nirrespective of which of these settings were changed. Now, a separate event\nis sent for each changed setting.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "The more general of two event types that may be used when\nsending an event to all users in a Zulip organization when\nthe configuration of the organization (realm) has changed.\n\nUnlike the simpler [realm/update](#realm-update) event format, this\nevent type supports multiple properties being changed in a\nsingle event.\n\nThis event is also sent when deactivating or reactivating a user\nfor settings set to anonymous user groups which the user is direct\nmember of. When deactivating the user, event is only sent to users\nwho cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when deactivating or reactivating a user.\n\nIn Zulip 7.0 (feature level 163), the realm setting\n`email_address_visibility` was removed. It was replaced by a [user\nsetting](/api/update-settings#parameter-email_address_visibility) with\na [realm user default][user-defaults], with the encoding of different\nvalues preserved. Clients can support all versions by supporting the\ncurrent API and treating every user as having the realm's\n`email_address_visibility` value.\n\n[user-defaults]: /api/update-realm-user-settings-defaults#parameter-email_address_visibility\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm',
                            op: 'update_dict',
                            property: 'default',
                            data: { message_content_edit_limit_seconds: 600 },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('realm_user_settings_defaults'),
                          ]),
                          op: v.literal('update'),
                          property: v.pipe(
                            v.string(),
                            v.description('The name of the property that was changed.\n'),
                          ),
                          value: v.pipe(
                            v.union([v.boolean(), v.pipe(v.number(), v.integer()), v.string()]),
                            v.description('The new value of the property.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to all users in a Zulip organization when the\n[default settings for new users][new-user-defaults]\nof the organization (realm) have changed.\n\n[new-user-defaults]: /help/configure-default-new-user-settings\n\nSee [PATCH /realm/user_settings_defaults](/api/update-realm-user-settings-defaults)\nfor details on possible properties.\n\n**Changes**: New in Zulip 5.0 (feature level 95).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'realm_user_settings_defaults',
                            op: 'update',
                            property: 'left_side_userlist',
                            value: false,
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('drafts')]),
                          op: v.literal('add'),
                          drafts: v.pipe(
                            v.array(DraftSchema),
                            v.description(
                              'An array containing objects for the newly created drafts.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('Event containing details of newly created drafts.\n'),
                      v.metadata({
                        examples: [
                          {
                            type: 'drafts',
                            op: 'add',
                            drafts: [
                              {
                                id: 17,
                                type: 'private',
                                to: [6],
                                topic: '',
                                content: 'Hello there!',
                                timestamp: 15954790200,
                              },
                            ],
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('drafts')]),
                          op: v.literal('update'),
                          draft: DraftSchema,
                        }),
                      ),
                      v.description('Event containing details for an edited draft.\n'),
                      v.metadata({
                        examples: [
                          {
                            type: 'drafts',
                            op: 'update',
                            draft: {
                              id: 17,
                              type: 'private',
                              to: [6, 7, 8, 9, 10],
                              topic: '',
                              content: 'Hello everyone!',
                              timestamp: 15954790200,
                            },
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('drafts')]),
                          op: v.literal('remove'),
                          draft_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the draft that was just deleted.\n'),
                          ),
                        }),
                      ),
                      v.description('Event containing the ID of a deleted draft.\n'),
                      v.metadata({ examples: [{ type: 'drafts', op: 'remove', draft_id: 17 }] }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('navigation_view')]),
                          op: v.literal('add'),
                          navigation_view: NavigationViewSchema,
                        }),
                      ),
                      v.description(
                        'Event containing details of a newly configured navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'navigation_view',
                            op: 'add',
                            navigation_view: {
                              fragment: 'narrow/is/alerted',
                              is_pinned: true,
                              name: 'Alert Words',
                            },
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('navigation_view')]),
                          op: v.literal('update'),
                          fragment: v.pipe(
                            v.string(),
                            v.description(
                              'The unique URL hash of the navigation view being updated.\n',
                            ),
                          ),
                          data: v.pipe(
                            v.partial(
                              v.strictObject({
                                name: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'The user-facing name for custom navigation views. Omit this field for built-in views.\n',
                                  ),
                                ),
                                is_pinned: v.pipe(
                                  v.nullable(v.boolean()),
                                  v.description(
                                    'Determines whether the view is pinned (true) or hidden in the menu (false).\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'A dictionary containing the updated properties of the navigation view.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event containing details of an update to an existing navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'navigation_view',
                            op: 'update',
                            fragment: 'narrow/is/alerted',
                            data: { is_pinned: false },
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('navigation_view')]),
                          op: v.literal('remove'),
                          fragment: v.pipe(
                            v.string(),
                            v.description(
                              'The unique URL hash of the navigation view that was just deleted.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event containing the fragment of a deleted navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'navigation_view',
                            op: 'remove',
                            fragment: 'narrow/is/mentioned',
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('saved_snippets')]),
                          op: v.literal('add'),
                          saved_snippet: SavedSnippetSchema,
                        }),
                      ),
                      v.description(
                        'Event containing details of a newly created saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'saved_snippets',
                            op: 'add',
                            saved_snippet: {
                              id: 1,
                              title: 'Example',
                              content: 'Welcome to the organization.',
                              date_created: 1681662420,
                            },
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('saved_snippets')]),
                          op: v.literal('update'),
                          saved_snippet: SavedSnippetSchema,
                        }),
                      ),
                      v.description(
                        'Event containing details of the edited saved snippet.\n\nClients should update the existing saved snippet with the\nID provided in the `saved_snippet` object.\n\n**Changes**: New in Zulip 10.0 (feature level 368).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'saved_snippets',
                            op: 'update',
                            saved_snippet: {
                              id: 1,
                              title: 'Example',
                              content: 'Welcome to the organization.',
                              date_created: 1681662420,
                            },
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('saved_snippets')]),
                          op: v.literal('remove'),
                          saved_snippet_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The ID of the saved snippet that was just deleted.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event containing the ID of a deleted saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                      ),
                      v.metadata({
                        examples: [{ type: 'saved_snippets', op: 'remove', saved_snippet_id: 17 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('reminders')]),
                          op: v.literal('add'),
                          reminders: v.pipe(
                            v.array(ReminderSchema),
                            v.description(
                              'An array of objects containing details of the newly created\nreminders.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when a reminder is scheduled.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'reminders',
                            op: 'add',
                            reminders: [
                              {
                                reminder_id: 17,
                                type: 'private',
                                to: [6],
                                content: 'Hello there!',
                                rendered_content: '<p>Hello there!</p>',
                                scheduled_delivery_timestamp: 1681662420,
                                failed: false,
                                reminder_target_message_id: 42,
                              },
                            ],
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('reminders')]),
                          op: v.literal('remove'),
                          reminder_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the reminder that was deleted.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when a reminder\nis deleted.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n",
                      ),
                      v.metadata({
                        examples: [{ type: 'reminders', op: 'remove', reminder_id: 17 }],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('scheduled_messages'),
                          ]),
                          op: v.literal('add'),
                          scheduled_messages: v.pipe(
                            v.array(ScheduledMessageSchema),
                            v.description(
                              'An array of objects containing details of the newly created\nscheduled messages.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when scheduled messages\nare created.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'scheduled_messages',
                            op: 'add',
                            scheduled_messages: [
                              {
                                scheduled_message_id: 17,
                                type: 'private',
                                to: [6],
                                content: 'Hello there!',
                                rendered_content: '<p>Hello there!</p>',
                                scheduled_delivery_timestamp: 1681662420,
                                failed: false,
                              },
                            ],
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('scheduled_messages'),
                          ]),
                          op: v.literal('update'),
                          scheduled_message: ScheduledMessageSchema,
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when a scheduled message\nis edited.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'scheduled_messages',
                            op: 'update',
                            scheduled_message: {
                              scheduled_message_id: 17,
                              type: 'private',
                              to: [6],
                              content: 'Hello there!',
                              rendered_content: '<p>Hello there!</p>',
                              scheduled_delivery_timestamp: 1681662420,
                              failed: false,
                            },
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([
                            EventTypeSchemaSchema,
                            v.literal('scheduled_messages'),
                          ]),
                          op: v.literal('remove'),
                          scheduled_message_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the scheduled message that was deleted.\n'),
                          ),
                        }),
                      ),
                      v.description(
                        "Event sent to a user's clients when a scheduled message\nis deleted.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                      ),
                      v.metadata({
                        examples: [
                          { type: 'scheduled_messages', op: 'remove', scheduled_message_id: 17 },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('channel_folder')]),
                          op: v.literal('add'),
                          channel_folder: ChannelFolderSchema,
                        }),
                      ),
                      v.description(
                        'Event sent to users in an organization when a channel folder is created.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'channel_folder',
                            op: 'add',
                            channel_folder: {
                              name: 'fronted',
                              creator_id: 9,
                              date_created: 1717484476,
                              description: 'Channels for frontend discussions',
                              rendered_description: '<p>Channels for frontend discussions</p>',
                              order: 1,
                              id: 2,
                              is_archived: false,
                            },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('channel_folder')]),
                          op: v.literal('update'),
                          channel_folder_id: v.pipe(
                            v.number(),
                            v.description('ID of the updated channel folder.\n'),
                          ),
                          data: v.pipe(
                            v.partial(
                              v.strictObject({
                                name: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The new name of the channel folder. Only present if the channel\nfolder's name changed.\n",
                                  ),
                                ),
                                description: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The new description of the channel folder. Only present if the\ndescription changed.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                  ),
                                ),
                                rendered_description: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The new rendered description of the channel folder. Only present\nif the description changed.\n',
                                  ),
                                ),
                                is_archived: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the channel folder is archived or not. Only present if\nthe channel folder is archived or unarchived.\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Dictionary containing the changed details of the channel folder.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to users in an organization when a channel folder is updated.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            type: 'channel_folder',
                            op: 'update',
                            data: { name: 'New frontend' },
                            id: 0,
                          },
                        ],
                      }),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          id: EventIdSchemaSchema,
                          type: v.intersect([EventTypeSchemaSchema, v.literal('channel_folder')]),
                          op: v.literal('reorder'),
                          order: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'A list of channel folder IDs representing the new order.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Event sent to users in an organization when channel folders are reordered.\n\n**Changes**: New in Zulip 11.0 (feature level 418).\n',
                      ),
                      v.metadata({
                        examples: [
                          { type: 'channel_folder', op: 'reorder', order: [3, 1, 2], id: 0 },
                        ],
                      }),
                    ),
                  ]),
                ),
                v.description(
                  'An array of `event` objects (possibly zero-length if `dont_block` is\nset) with IDs newer than `last_event_id`. Event IDs are\nguaranteed to be increasing, but they are not guaranteed to be\nconsecutive.\n',
                ),
              ),
              queue_id: v.pipe(v.string(), v.description('The ID of the registered queue.\n')),
            }),
          ),
          v.metadata({
            examples: [
              {
                queue_id: 'fb67bf8a-c031-47cc-84cf-ed80accacda8',
                events: [
                  {
                    id: 0,
                    message: {
                      avatar_url: 'https://url/for/othello-bots/avatar',
                      client: 'website',
                      content: 'I come not, friends, to steal away your hearts.',
                      content_type: 'text/x-markdown',
                      display_recipient: 'Denmark',
                      id: 12345678,
                      recipient_id: 12314,
                      sender_email: 'othello-bot@example.com',
                      sender_full_name: 'Othello Bot',
                      sender_id: 13215,
                      sender_realm_str: 'example',
                      topic_links: [],
                      timestamp: 1375978403,
                      type: 'stream',
                    },
                    type: 'message',
                  },
                  {
                    id: 1,
                    message: {
                      avatar_url: 'https://url/for/othello-bots/avatar',
                      client: 'website',
                      content: 'With mirth and laughter let old wrinkles come.',
                      content_type: 'text/x-markdown',
                      display_recipient: [
                        { email: 'hamlet@example.com', full_name: 'Hamlet of Denmark', id: 31572 },
                      ],
                      id: 12345679,
                      recipient_id: 18391,
                      sender_email: 'othello-bot@example.com',
                      sender_full_name: 'Othello Bot',
                      sender_id: 13215,
                      sender_realm_str: 'example',
                      subject: '',
                      topic_links: [],
                      timestamp: 1375978404,
                      type: 'private',
                    },
                    type: 'message',
                  },
                ],
                msg: '',
                result: 'success',
              },
            ],
          }),
        ),
      ]),
    ),
  deleteEvents: oc
    .route({
      method: 'DELETE',
      path: '/events',
      tags: ['real_time_events'],
      summary: 'Delete an event queue',
      description: 'Delete a previously registered queue.\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  getGetStreamId: oc
    .route({
      method: 'GET',
      path: '/get_stream_id',
      tags: ['channels'],
      summary: 'Get channel ID',
      description: 'Get the unique ID of a given channel.\n',
      successDescription: 'Success.',
    })
    .input(v.object({ stream: v.string() }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              stream_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID of the given channel.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', stream_id: 15 }] }),
        ),
      ]),
    ),
  postMarkAllAsRead: oc
    .route({
      method: 'POST',
      path: '/mark_all_as_read',
      tags: ['messages'],
      summary: 'Mark all messages as read',
      description:
        'Marks all of the current user\'s unread messages as read.\n\nBecause this endpoint marks messages as read in batches, it is possible\nfor the request to time out after only marking some messages as read.\nWhen this happens, the `complete` boolean field in the success response\nwill be `false`. Clients should repeat the request when handling such a\nresponse. If all messages were marked as read, then the success response\nwill return `"complete": true`.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n\nBefore Zulip 8.0 (feature level 211), if the server\'s\nprocessing was interrupted by a timeout, but some messages were marked\nas read, then it would return `"result": "partially_completed"`, along\nwith a `code` field for an error string, in the success response to\nindicate that there was a timeout and that the client should repeat the\nrequest.\n\nBefore Zulip 6.0 (feature level 153), this request did a single atomic\noperation, which could time out with 10,000s of unread messages to mark\nas read. As of this feature level, messages are marked as read in\nbatches, starting with the newest messages, so that progress is made\neven if the request times out. And, instead of returning an error when\nthe request times out and some messages have been marked as read, a\nsuccess response with `"result": "partially_completed"` is returned.\n',
      deprecated: true,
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
            complete: v.pipe(
              v.boolean(),
              v.description(
                'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
              ),
            ),
          }),
          v.metadata({ examples: [{ msg: '', result: 'success', complete: true }] }),
        ),
      ]),
    ),
  postMarkStreamAsRead: oc
    .route({
      method: 'POST',
      path: '/mark_stream_as_read',
      tags: ['messages'],
      summary: 'Mark messages in a channel as read',
      description:
        'Mark all the unread messages in a channel as read.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n',
      deprecated: true,
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postMarkTopicAsRead: oc
    .route({
      method: 'POST',
      path: '/mark_topic_as_read',
      tags: ['messages'],
      summary: 'Mark messages in a topic as read',
      description:
        'Mark all the unread messages in a topic as read.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n',
      deprecated: true,
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  getAttachments: oc
    .route({
      method: 'GET',
      path: '/attachments',
      tags: ['users'],
      summary: 'Get attachments',
      description: 'Fetch metadata on files uploaded by the requesting user.\n',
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
              attachments: v.pipe(
                v.array(AttachmentSchema),
                v.description(
                  'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
                ),
              ),
              upload_space_used: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The total size of all files uploaded by users in the organization,\nin bytes.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                attachments: [
                  {
                    id: 1,
                    name: '166050.jpg',
                    path_id: '2/ce/DfOkzwdg_IwlrN3myw3KGtiJ/166050.jpg',
                    size: 571946,
                    create_time: 1588145417,
                    message_ids: [102, 103],
                  },
                ],
                upload_space_used: 571946,
              },
            ],
          }),
        ),
      ]),
    ),
  deleteAttachmentsAttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/attachments/{attachment_id}',
      tags: ['users'],
      summary: 'Delete an attachment',
      description:
        'Delete an uploaded file given its attachment ID.\n\nNote that uploaded files that have been referenced in at least\none message are automatically deleted once the last message\ncontaining a link to them is deleted (whether directly or via\na [message retention policy](/help/message-retention-policy)).\n\nUploaded files that are never used in a message are\nautomatically deleted a few weeks after being uploaded.\n\nAttachment IDs can be contained from [GET /attachments](/api/get-attachments).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getBotStorage: oc
    .route({
      method: 'GET',
      path: '/bot_storage',
      tags: ['bots'],
      summary: "Get a bot's stored data",
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nRetrieve [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        keys: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['foo']] }),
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
              storage: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.description('`{key}`: The stored string value for this key.\n'),
                  ),
                ),
                v.description(
                  'A dictionary with string key-value pairs of\ndata stored for the bot user.\n\nIf the `keys` parameter was passed, then only\nthe key-value pairs matching the list of keys\nwill be returned.\n',
                ),
              ),
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '', storage: { foo: 'bar' } }] }),
        ),
      ]),
    ),
  putBotStorage: oc
    .route({
      method: 'PUT',
      path: '/bot_storage',
      tags: ['bots'],
      summary: "Update a bot's stored data",
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nAdd or update [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\nEach bot has a limited storage set by the server, which normally is a\ndefault of 10,000,000 characters.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  deleteBotStorage: oc
    .route({
      method: 'DELETE',
      path: '/bot_storage',
      tags: ['bots'],
      summary: "Remove a bot's stored data",
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nDelete [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  getDrafts: oc
    .route({
      method: 'GET',
      path: '/drafts',
      tags: ['drafts'],
      summary: 'Get drafts',
      description: 'Fetch all drafts for the current user.\n',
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
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
                ),
                v.metadata({ examples: [3] }),
              ),
              drafts: v.pipe(
                v.array(DraftSchema),
                v.description(
                  "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                count: 3,
                drafts: [
                  {
                    id: 1,
                    type: 'stream',
                    to: [3],
                    topic: 'sync drafts',
                    content: "Let's add backend support for syncing drafts.",
                    timestamp: 1595479019,
                  },
                  {
                    id: 2,
                    type: 'private',
                    to: [4],
                    topic: '',
                    content: 'What if we made it possible to sync drafts in Zulip?',
                    timestamp: 1595479019,
                  },
                  {
                    id: 3,
                    type: 'private',
                    to: [4, 10],
                    topic: '',
                    content: 'What if we made it possible to sync drafts in Zulip?',
                    timestamp: 1595479019,
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postDrafts: oc
    .route({
      method: 'POST',
      path: '/drafts',
      tags: ['drafts'],
      summary: 'Create drafts',
      description:
        'Create one or more drafts on the server. These drafts will be automatically\nsynchronized to other clients via `drafts` events.\n',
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
              ids: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
                ),
              ),
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '', ids: [1, 2, 3] }] }),
        ),
      ]),
    ),
  deleteDraftsDraftId: oc
    .route({
      method: 'DELETE',
      path: '/drafts/{draft_id}',
      tags: ['drafts'],
      summary: 'Delete a draft',
      description:
        'Delete a single draft from the server. The deletion will be automatically\nsynchronized to other clients via a `drafts` event.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        draft_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  patchDraftsDraftId: oc
    .route({
      method: 'PATCH',
      path: '/drafts/{draft_id}',
      tags: ['drafts'],
      summary: 'Edit a draft',
      description:
        'Edit a draft on the server. The edit will be automatically\nsynchronized to other clients via `drafts` events.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        draft_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getNavigationViews: oc
    .route({
      method: 'GET',
      path: '/navigation_views',
      tags: ['navigation_views'],
      summary: 'Get all navigation views',
      description:
        'Fetch all configured custom navigation views for the current user.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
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
              navigation_views: v.pipe(
                v.array(NavigationViewSchema),
                v.description("An array of dictionaries containing the user's navigation views.\n"),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                navigation_views: [
                  { fragment: 'narrow/is/alerted', is_pinned: false, name: 'Alert Words' },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postNavigationViews: oc
    .route({
      method: 'POST',
      path: '/navigation_views',
      tags: ['navigation_views'],
      summary: 'Add a navigation view',
      description:
        'Adds a new custom left sidebar navigation view configuration\nfor the current user.\n\nThis can be used both to configure built-in navigation views,\nor to add new navigation views.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      successDescription: 'Request succeeded.',
    })
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(v.strictObject({ result: v.any(), msg: v.any() })),
          v.metadata({ examples: [{ result: 'success', msg: '' }] }),
        ),
      ]),
    ),
  deleteNavigationViewsFragment: oc
    .route({
      method: 'DELETE',
      path: '/navigation_views/{fragment}',
      tags: ['navigation_views'],
      summary: 'Remove a navigation view',
      description:
        'Remove a navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      successDescription: 'Success.',
    })
    .input(v.object({ fragment: v.string() }))
    .output(JsonSuccessSchema),
  patchNavigationViewsFragment: oc
    .route({
      method: 'PATCH',
      path: '/navigation_views/{fragment}',
      tags: ['navigation_views'],
      summary: 'Update the navigation view',
      description:
        "Update the details of an existing configured navigation view,\nsuch as its name or whether it's pinned.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
      successDescription: 'Success.',
    })
    .input(v.object({ fragment: v.string() }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(v.strictObject({ result: v.any(), msg: v.any() })),
          v.metadata({ examples: [{ result: 'success', msg: '' }] }),
        ),
      ]),
    ),
  getSavedSnippets: oc
    .route({
      method: 'GET',
      path: '/saved_snippets',
      tags: ['drafts'],
      summary: 'Get all saved snippets',
      description:
        'Fetch all the saved snippets for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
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
              saved_snippets: v.pipe(
                v.array(SavedSnippetSchema),
                v.description(
                  "An array of dictionaries containing data on all of the current user's\nsaved snippets.\n",
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                saved_snippets: [
                  {
                    id: 1,
                    title: 'Example',
                    content: 'Welcome to the organization.',
                    date_created: 1681662420,
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postSavedSnippets: oc
    .route({
      method: 'POST',
      path: '/saved_snippets',
      tags: ['drafts'],
      summary: 'Create a saved snippet',
      description:
        'Create a new saved snippet for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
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
              saved_snippet_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The unique ID of the saved snippet created.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '', saved_snippet_id: 1 }] }),
        ),
      ]),
    ),
  deleteSavedSnippetsSavedSnippetId: oc
    .route({
      method: 'DELETE',
      path: '/saved_snippets/{saved_snippet_id}',
      tags: ['drafts'],
      summary: 'Delete a saved snippet',
      description:
        'Delete a saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        saved_snippet_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  patchSavedSnippetsSavedSnippetId: oc
    .route({
      method: 'PATCH',
      path: '/saved_snippets/{saved_snippet_id}',
      tags: ['drafts'],
      summary: 'Edit a saved snippet',
      description:
        'Edit a saved snippet for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 368).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        saved_snippet_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getReminders: oc
    .route({
      method: 'GET',
      path: '/reminders',
      tags: ['reminders'],
      summary: 'Get reminders',
      description:
        'Fetch all [reminders](/help/schedule-a-reminder) for the\ncurrent user.\n\nReminders are messages the user has scheduled to be sent in the\nfuture to themself.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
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
              reminders: v.pipe(
                v.array(ReminderSchema),
                v.description(
                  "Returns all of the current user's undelivered reminders,\nordered by `scheduled_delivery_timestamp` (ascending).\n",
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                reminders: [
                  {
                    reminder_id: 27,
                    to: [6],
                    type: 'private',
                    content: 'Hi',
                    rendered_content: '<p>Hi</p>',
                    scheduled_delivery_timestamp: 1681662420,
                    failed: false,
                    reminder_target_message_id: 42,
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postReminders: oc
    .route({
      method: 'POST',
      path: '/reminders',
      tags: ['reminders'],
      summary: 'Create a message reminder',
      description:
        'Schedule a reminder to be sent to the current user at the specified time. The reminder will link the relevant message.\n\n**Changes**: New in Zulip 11.0 (feature level 381).\n',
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
              reminder_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique ID of the scheduled message reminder.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', reminder_id: 42, result: 'success' }] }),
        ),
      ]),
    ),
  deleteRemindersReminderId: oc
    .route({
      method: 'DELETE',
      path: '/reminders/{reminder_id}',
      tags: ['reminders'],
      summary: 'Delete a reminder',
      description:
        'Delete, and therefore cancel sending, a previously [scheduled\nreminder](/help/schedule-a-reminder).\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        reminder_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getScheduledMessages: oc
    .route({
      method: 'GET',
      path: '/scheduled_messages',
      tags: ['scheduled_messages'],
      summary: 'Get scheduled messages',
      description:
        'Fetch all [scheduled messages](/help/schedule-a-message) for\nthe current user.\n\nScheduled messages are messages the user has scheduled to be\nsent in the future via the send later feature.\n\n**Changes**: New in Zulip 7.0 (feature level 173).\n',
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
              scheduled_messages: v.pipe(
                v.array(ScheduledMessageSchema),
                v.description(
                  "Returns all of the current user's undelivered scheduled\nmessages, ordered by `scheduled_delivery_timestamp`\n(ascending).\n",
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                scheduled_messages: [
                  {
                    scheduled_message_id: 27,
                    to: 14,
                    type: 'stream',
                    content: 'Hi',
                    rendered_content: '<p>Hi</p>',
                    topic: 'Introduction',
                    scheduled_delivery_timestamp: 1681662420,
                    failed: false,
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postScheduledMessages: oc
    .route({
      method: 'POST',
      path: '/scheduled_messages',
      tags: ['scheduled_messages'],
      summary: 'Create a scheduled message',
      description:
        'Create a new [scheduled message](/help/schedule-a-message).\n\n**Changes**: In Zulip 7.0 (feature level 184), moved support for\n[editing a scheduled message](/api/update-scheduled-message) to a\nseparate API endpoint, which removed the `scheduled_message_id`\nparameter from this endpoint.\n\nNew in Zulip 7.0 (feature level 179).\n',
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
              scheduled_message_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The unique ID of the scheduled message.\n\nThis is different from the unique ID that the message will have\nafter it is sent.\n',
                ),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', scheduled_message_id: 42, result: 'success' }] }),
        ),
      ]),
    ),
  deleteScheduledMessagesScheduledMessageId: oc
    .route({
      method: 'DELETE',
      path: '/scheduled_messages/{scheduled_message_id}',
      tags: ['scheduled_messages'],
      summary: 'Delete a scheduled message',
      description:
        'Delete, and therefore cancel sending, a previously [scheduled\nmessage](/help/schedule-a-message).\n\n**Changes**: New in Zulip 7.0 (feature level 173).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        scheduled_message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  patchScheduledMessagesScheduledMessageId: oc
    .route({
      method: 'PATCH',
      path: '/scheduled_messages/{scheduled_message_id}',
      tags: ['scheduled_messages'],
      summary: 'Edit a scheduled message',
      description:
        'Edit an existing [scheduled message](/help/schedule-a-message).\n\n**Changes**: New in Zulip 7.0 (feature level 184).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        scheduled_message_id: v.pipe(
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
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '' }] }),
        ),
      ]),
    ),
  postDefaultStreams: oc
    .route({
      method: 'POST',
      path: '/default_streams',
      tags: ['channels'],
      summary: 'Add a default channel',
      description:
        'Add a channel to the set of [default channels][default-channels]\nfor new users joining the organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  deleteDefaultStreams: oc
    .route({
      method: 'DELETE',
      path: '/default_streams',
      tags: ['channels'],
      summary: 'Remove a default channel',
      description:
        'Remove a channel from the set of [default channels][default-channels]\nfor new users joining the organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  getMessages: oc
    .route({
      method: 'GET',
      path: '/messages',
      tags: ['messages'],
      summary: 'Get messages',
      description:
        "This endpoint is the primary way to fetch messages. It is used by all official\nZulip clients (e.g. the web, desktop, mobile, and terminal clients) as well as\nmany bots, API clients, backup scripts, etc.\n\nMost queries will specify a [narrow filter](/api/get-messages#parameter-narrow),\nto fetch the messages matching any supported [search\nquery](/help/search-for-messages). If not specified, it will return messages\ncorresponding to the user's [combined feed](/help/combined-feed). There are two\nways to specify which messages matching the narrow filter to fetch:\n\n- A range of messages, described by an `anchor` message ID (or a string-format\n  specification of how the server should computer an anchor to use) and a maximum\n  number of messages in each direction from that anchor.\n\n- A rarely used variant (`message_ids`) where the client specifies the message IDs\n  to fetch.\n\nThe server returns the matching messages, sorted by message ID, as well as some\nmetadata that makes it easy for a client to determine whether there are more\nmessages matching the query that were not returned due to the `num_before` and\n`num_after` limits.\n\nNote that a user's message history does not contain messages sent to\nchannels before they [subscribe](/api/subscribe), and newly created\nbot users are not usually subscribed to any channels.\n\nWe recommend requesting at most 1000 messages in a batch, to avoid generating very\nlarge HTTP responses. A maximum of 5000 messages can be obtained per request;\nattempting to exceed this will result in an error.\n\n**Changes**: The `message_ids` option is new in Zulip 10.0 (feature level 300).\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        anchor: v.optional(AnchorSchema),
        include_anchor: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        anchor_date: v.optional(v.string()),
        num_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        num_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        narrow: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.union([
                  v.strictObject({
                    operator: v.string(),
                    operand: v.union([
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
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
                    ]),
                    negated: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                    ),
                  }),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                    v.length(2),
                  ),
                ]),
              ),
            ),
            [],
          ),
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
        apply_markdown: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        use_first_unread_anchor: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        message_ids: v.optional(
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
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.optional(v.any()),
            anchor: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The same `anchor` specified in the request (or the computed one, if\n`use_first_unread_anchor` is `true`).\n\nOnly present if `message_ids` is not provided.\n',
                ),
              ),
            ),
            found_newest: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the server promises that the `messages` list includes the very\nnewest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
                ),
              ),
            ),
            found_oldest: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the server promises that the `messages` list includes the very\noldest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
                ),
              ),
            ),
            found_anchor: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the anchor message is included in the\nresponse. If the message with the ID specified\nin the request does not exist, did not match\nthe narrow, or was excluded via\n`"include_anchor": false`, this will be false.\n',
                ),
              ),
            ),
            history_limited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the message history was limited due to\nplan restrictions. This flag is set to `true`\nonly when the oldest messages(`found_oldest`)\nmatching the narrow is fetched.\n',
                ),
              ),
            ),
            messages: v.pipe(
              v.array(
                v.intersect([
                  MessagesBaseSchema,
                  v.partial(
                    v.strictObject({
                      avatar_url: v.nullable(v.any()),
                      client: v.any(),
                      content: v.any(),
                      content_type: v.any(),
                      display_recipient: v.any(),
                      edit_history: v.any(),
                      id: v.any(),
                      is_me_message: v.any(),
                      last_edit_timestamp: v.any(),
                      last_moved_timestamp: v.any(),
                      reactions: v.any(),
                      recipient_id: v.any(),
                      sender_email: v.any(),
                      sender_full_name: v.any(),
                      sender_id: v.any(),
                      sender_realm_str: v.any(),
                      stream_id: v.any(),
                      subject: v.any(),
                      submessages: v.any(),
                      timestamp: v.any(),
                      topic_links: v.any(),
                      type: v.any(),
                      flags: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                        ),
                      ),
                      match_content: v.pipe(
                        v.string(),
                        v.description(
                          'Only present if keyword search was included among the narrow parameters.\n\nHTML content of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                        ),
                      ),
                      match_subject: v.pipe(
                        v.string(),
                        v.description(
                          'Only present if keyword search was included among the narrow parameters.\n\nHTML-escaped topic of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                        ),
                      ),
                    }),
                  ),
                ]),
              ),
              v.description(
                'An array of `message` objects.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
              ),
            ),
          }),
          v.metadata({
            examples: [
              {
                anchor: 21,
                found_newest: true,
                found_anchor: true,
                result: 'success',
                msg: '',
                messages: [
                  {
                    subject: '',
                    sender_realm_str: 'zulip',
                    type: 'private',
                    content:
                      '<p>Security experts agree that relational algorithms are an interesting new topic in the field of networking, and scholars concur.</p>',
                    flags: ['read'],
                    id: 16,
                    display_recipient: [
                      {
                        id: 4,
                        is_mirror_dummy: false,
                        email: 'hamlet@zulip.com',
                        full_name: 'King Hamlet',
                      },
                      { id: 5, is_mirror_dummy: false, email: 'iago@zulip.com', full_name: 'Iago' },
                      {
                        id: 8,
                        is_mirror_dummy: false,
                        email: 'prospero@zulip.com',
                        full_name: 'Prospero from The Tempest',
                      },
                    ],
                    content_type: 'text/html',
                    is_me_message: false,
                    timestamp: 1527921326,
                    sender_id: 4,
                    sender_full_name: 'King Hamlet',
                    recipient_id: 27,
                    topic_links: [],
                    client: 'ZulipDataImport',
                    avatar_url:
                      'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                    submessages: [],
                    sender_email: 'hamlet@zulip.com',
                    reactions: [],
                  },
                  {
                    subject: 'Verona3',
                    stream_id: 5,
                    sender_realm_str: 'zulip',
                    type: 'stream',
                    content:
                      '<p>Wait, is this from the frontend js code or backend python code</p>',
                    flags: ['read'],
                    id: 21,
                    display_recipient: 'Verona',
                    content_type: 'text/html',
                    is_me_message: false,
                    timestamp: 1527939746,
                    sender_id: 4,
                    sender_full_name: 'King Hamlet',
                    recipient_id: 20,
                    topic_links: [],
                    client: 'ZulipDataImport',
                    avatar_url:
                      'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                    submessages: [],
                    sender_email: 'hamlet@zulip.com',
                    reactions: [],
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postMessages: oc
    .route({
      method: 'POST',
      path: '/messages',
      tags: ['messages'],
      summary: 'Send a message',
      description:
        'Send a [channel message](/help/introduction-to-topics) or a\n[direct message](/help/direct-messages).\n',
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
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The unique ID assigned to the sent message.\n'),
            ),
            message_url: v.pipe(
              v.string(),
              v.description(
                "A URL that [links directly to the sent\nmessage](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nwithin its conversation.\n\nFor channel messages, [the channel's name is included in the\nURL](/api/zulip-urls#encoding-channels) only when the sender has access to\nthe channel's metadata. Otherwise, a URL referencing the channel by ID alone\nis returned, so that the channel's name is not revealed to a sender who\ncannot otherwise access it (such as a bot with permission to post to the\nchannel but not to read it).\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n",
              ),
            ),
            message_link: v.pipe(
              v.string(),
              v.description(
                'A [Markdown link](/help/format-your-message-using-markdown#links) to the\nsent message within its conversation, matching the link produced by the\n["Copy link to\nmessage"](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nfeature in the Zulip web app; for example,\n`[#channel name > topic name @ 💬](message_url)`.\n\nFor direct messages, and for channel messages where the channel name is\nomitted from `message_url` as described above, this is the same plain URL as\n`message_url` since there is no suitable text label for the Markdown link\nformatting.\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n',
              ),
            ),
            automatic_new_visibility_policy: v.optional(
              v.pipe(
                v.union([v.literal(2), v.literal(3)]),
                v.description(
                  "If the message's sender had configured their [visibility policy settings](/help/mute-a-topic)\nto potentially automatically follow or unmute topics when sending messages,\nand one of these policies did in fact change the user's visibility policy\nfor the topic where this message was sent, the new value for that user's\nvisibility policy for the recipient topic.\n\nOnly present if the sender's visibility was in fact changed.\n\nThe value can be either [unmuted or followed](/api/update-user-topic#parameter-visibility_policy).\n\nClients will also be notified about the change in policy via a\n`user_topic` event as usual. This field is intended to be used by clients\nto explicitly inform the user when a topic's visibility policy was changed\nautomatically due to sending a message.\n\nFor example, the Zulip web application uses this field to decide whether\nto display a warning or notice suggesting to unmute the topic after\nsending a message to a muted channel. Such a notice would be confusing in\nthe event that the act of sending the message had already resulted in the\nuser automatically unmuting or following the topic in question.\n\n**Changes**: New in Zulip 8.0 (feature level 218).\n",
                ),
              ),
            ),
          }),
          v.metadata({
            examples: [
              {
                msg: '',
                id: 42,
                message_url:
                  'https://example.zulipchat.com/#narrow/channel/7-test-here/topic/test/near/42',
                message_link:
                  '[#test here > test @ 💬](https://example.zulipchat.com/#narrow/channel/7-test-here/topic/test/near/42)',
                automatic_new_visibility_policy: 2,
                result: 'success',
              },
            ],
          }),
        ),
      ]),
    ),
  getMessagesMessageIdHistory: oc
    .route({
      method: 'GET',
      path: '/messages/{message_id}/history',
      tags: ['messages'],
      summary: "Get a message's edit history",
      description:
        'Fetch the message edit history of a previously edited message.\n\nNote that edit history may be disabled in some organizations; see the\n[Zulip help center documentation on editing messages][edit-settings].\n\n[edit-settings]: /help/view-a-messages-edit-history\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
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
              message_history: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      topic: v.pipe(
                        v.string(),
                        v.description(
                          'The topic of the message immediately\nafter this edit event.\n',
                        ),
                      ),
                      prev_topic: v.pipe(
                        v.string(),
                        v.description(
                          "Only present if message's topic was edited.\n\nThe topic of the message immediately\nprior to this edit event.\n",
                        ),
                      ),
                      stream: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "Only present if message's channel was edited.\n\nThe ID of the channel containing the message\nimmediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
                        ),
                      ),
                      prev_stream: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "Only present if message's channel was edited.\n\nThe ID of the channel containing the message immediately\nprior to this edit event.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
                        ),
                      ),
                      content: v.pipe(
                        v.string(),
                        v.description(
                          'The raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message\nimmediately after this edit event.\n',
                        ),
                      ),
                      rendered_content: v.pipe(
                        v.string(),
                        v.description(
                          "The rendered HTML representation of `content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                        ),
                      ),
                      prev_content: v.pipe(
                        v.string(),
                        v.description(
                          "Only present if message's content was edited.\n\nThe raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message immediately\nprior to this edit event.\n",
                        ),
                      ),
                      prev_rendered_content: v.pipe(
                        v.string(),
                        v.description(
                          "Only present if message's content was edited.\n\nThe rendered HTML representation of `prev_content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                        ),
                      ),
                      user_id: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'The ID of the user that made the edit.\n\nWill be `null` only for edit history\nevents predating March 2017.\n\nClients can display edit history events where this\nis `null` as modified by either the sender (for content\nedits) or an unknown user (for topic edits).\n',
                        ),
                      ),
                      content_html_diff: v.pipe(
                        v.string(),
                        v.description(
                          "Only present if message's content was edited.\n\nAn HTML diff between this version of the message\nand the previous one.\n",
                        ),
                      ),
                      timestamp: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The UNIX timestamp for this edit.\n'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'A chronologically sorted, oldest to newest, array\nof `snapshot` objects, each one with the values of\nthe message after the edit.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                message_history: [
                  {
                    content: 'Hello!',
                    topic: 'party at my houz',
                    rendered_content: '<p>Hello!</p>',
                    timestamp: 1530129122,
                    user_id: 5,
                  },
                  {
                    topic: 'party at my house',
                    content: 'Howdy!',
                    prev_content: 'Hello!',
                    rendered_content: '<p>Howdy!</p>',
                    user_id: 5,
                    prev_rendered_content: '<p>Hello!</p>',
                    content_html_diff:
                      '<div><p><span class="highlight_text_inserted">Howdy!</span></p> <p><span class="highlight_text_deleted">Hello!</span></p></div>',
                    prev_topic: 'party at my houz',
                    timestamp: 1530129134,
                  },
                ],
                msg: '',
                result: 'success',
              },
            ],
          }),
        ),
      ]),
    ),
  postMessagesFlags: oc
    .route({
      method: 'POST',
      path: '/messages/flags',
      tags: ['messages'],
      summary: 'Update personal message flags',
      description:
        'Add or remove personal message flags like `read` and `starred`\non a collection of message IDs.\n\nSee also the endpoint for [updating flags on a range of\nmessages within a narrow](/api/update-message-flags-for-narrow).\n',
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
              messages: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('An array with the IDs of the modified messages.\n'),
              ),
              ignored_because_not_subscribed_channels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                messages: [4, 18, 15],
                ignored_because_not_subscribed_channels: [12, 13, 9],
                result: 'success',
              },
            ],
          }),
        ),
      ]),
    ),
  postMessagesFlagsNarrow: oc
    .route({
      method: 'POST',
      path: '/messages/flags/narrow',
      tags: ['messages'],
      summary: 'Update personal message flags for narrow',
      description:
        'Add or remove personal message flags like `read` and `starred`\non a range of messages within a narrow.\n\nSee also [the endpoint for updating flags on specific message\nIDs](/api/update-message-flags).\n\n**Changes**: New in Zulip 6.0 (feature level 155).\n',
      successDescription: 'Success.',
    })
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            processed_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The number of messages that were within the\nupdate range (at most `num_before + 1 +\nnum_after`).\n',
              ),
            ),
            updated_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "The number of messages where the flag's\nvalue was changed (at most\n`processed_count`).\n",
              ),
            ),
            first_processed_id: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The ID of the oldest message within the\nupdate range, or `null` if the range was\nempty.\n',
              ),
            ),
            last_processed_id: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The ID of the newest message within the\nupdate range, or `null` if the range was\nempty.\n',
              ),
            ),
            found_oldest: v.pipe(
              v.boolean(),
              v.description(
                'Whether the update range reached backward\nfar enough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`first_processed_id`).\n',
              ),
            ),
            found_newest: v.pipe(
              v.boolean(),
              v.description(
                'Whether the update range reached forward far\nenough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`last_processed_id`).\n',
              ),
            ),
            ignored_because_not_subscribed_channels: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
                ),
              ),
            ),
          }),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                processed_count: 11,
                updated_count: 8,
                first_processed_id: 35,
                last_processed_id: 55,
                found_oldest: false,
                found_newest: true,
                ignored_because_not_subscribed_channels: [12, 13, 9],
              },
            ],
          }),
        ),
      ]),
    ),
  postMessagesRender: oc
    .route({
      method: 'POST',
      path: '/messages/render',
      tags: ['messages'],
      summary: 'Render a message',
      description: 'Render a message to HTML.\n',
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
              rendered: v.pipe(v.string(), v.description('The rendered HTML.\n')),
            }),
          ),
          v.metadata({
            examples: [{ msg: '', rendered: '<p><strong>foo</strong></p>', result: 'success' }],
          }),
        ),
      ]),
    ),
  postMessagesMessageIdReactions: oc
    .route({
      method: 'POST',
      path: '/messages/{message_id}/reactions',
      tags: ['messages'],
      summary: 'Add an emoji reaction',
      description: 'Add an [emoji reaction](/help/emoji-reactions) to a message.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  deleteMessagesMessageIdReactions: oc
    .route({
      method: 'DELETE',
      path: '/messages/{message_id}/reactions',
      tags: ['messages'],
      summary: 'Remove an emoji reaction',
      description: 'Remove an [emoji reaction](/help/emoji-reactions) from a message.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getMessagesMessageIdReadReceipts: oc
    .route({
      method: 'GET',
      path: '/messages/{message_id}/read_receipts',
      tags: ['messages'],
      summary: "Get a message's read receipts",
      description:
        "Returns a list containing the IDs for all users who have\nmarked the message as read (and whose privacy settings allow\nsharing that information).\n\nThe list of users IDs will include any bots who have marked\nthe message as read via the API (providing a way for bots to\nindicate whether they have processed a message successfully in\na way that can be easily inspected in a Zulip client). Bots\nfor which this behavior is not desired may disable the\n`send_read_receipts` setting via the API.\n\nIt will never contain the message's sender.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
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
              user_ids: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'An array of IDs of users who have marked the target message as\nread and whose read status is available to the current user.\n\nThe IDs of users who have disabled sending read receipts\n(`"send_read_receipts": false`) will never appear in the response,\nnor will the message\'s sender. Additionally, the IDs of any users\nwho have been muted by the current user or who have muted the\ncurrent user will not be included in the response.\n\nThe current user\'s ID will appear if they have marked the target\nmessage as read.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), the IDs of\nusers who have been muted by or have muted the current user were\nincluded in the response.\n',
                ),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', user_ids: [3, 7, 9] }] }),
        ),
      ]),
    ),
  getMessagesMatchesNarrow: oc
    .route({
      method: 'GET',
      path: '/messages/matches_narrow',
      tags: ['messages'],
      summary: 'Check if messages match a narrow',
      description:
        'Check whether a set of messages match a [narrow](/api/construct-narrow).\n\nFor many common narrows (e.g. a topic), clients can write an efficient\nclient-side check to determine whether a newly arrived message belongs\nin the view.\n\nThis endpoint is designed to allow clients to handle more complex narrows\nfor which the client does not (or in the case of full-text search, cannot)\nimplement this check.\n\nThe format of the `match_subject` and `match_content` objects is designed\nto match those returned by the [`GET /messages`](/api/get-messages#response)\nendpoint, so that a client can splice these fields into a `message` object\nreceived from [`GET /events`](/api/get-events#message) and end up with an\nextended message object identical to how a [`GET /messages`](/api/get-messages)\nrequest for the current narrow would have returned the message.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        msg_ids: v.pipe(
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
        narrow: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.object({})),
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
              messages: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        match_content: v.pipe(
                          v.string(),
                          v.description(
                            'HTML content of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included, wrapping the matches for the search keywords.\n',
                          ),
                        ),
                        match_subject: v.pipe(
                          v.string(),
                          v.description(
                            'HTML-escaped topic of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included wrapping the matches for the search keywords.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      '`message_id`: The ID of the message that matches the narrow. No record will be returned\nfor queried messages that do not match the narrow.\n',
                    ),
                  ),
                ),
                v.description(
                  'A dictionary with a key for each queried message that matches the narrow,\nwith message IDs as keys and search rendering data as values.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                messages: {
                  '31': {
                    match_content:
                      '<p><a href="http://foo.com" target="_blank" title="http://foo.com">http://foo.com</a></p>',
                    match_subject: 'test_topic',
                  },
                },
              },
            ],
          }),
        ),
      ]),
    ),
  getMessagesMessageId: oc
    .route({
      method: 'GET',
      path: '/messages/{message_id}',
      tags: ['messages'],
      summary: 'Fetch a single message',
      description:
        "Given a message ID, return the message object.\n\nAdditionally, a `raw_content` field is included. This field is\nuseful for clients that primarily work with HTML-rendered\nmessages but might need to occasionally fetch the message's\nraw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) (e.g. for [view\nsource](/help/view-the-markdown-source-of-a-message) or\nprefilling a message edit textarea).\n\n**Changes**: Before Zulip 5.0 (feature level 120), this\nendpoint only returned the `raw_content` field.\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        apply_markdown: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
              raw_content: v.pipe(
                v.string(),
                v.description(
                  'The raw Markdown content of the message.\n\nSee the help center article on [message formatting](/help/format-your-message-using-markdown) for details on Zulip-flavored Markdown.\n\n**Deprecated** and to be removed once no longer required for\nlegacy clients. Modern clients should prefer passing\n`"apply_markdown": false` to request raw message content.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              message: v.pipe(
                v.intersect([
                  MessagesBaseSchema,
                  v.partial(
                    v.strictObject({
                      avatar_url: v.nullable(v.any()),
                      client: v.any(),
                      content: v.any(),
                      content_type: v.any(),
                      display_recipient: v.any(),
                      edit_history: v.any(),
                      id: v.any(),
                      is_me_message: v.any(),
                      last_edit_timestamp: v.any(),
                      last_moved_timestamp: v.any(),
                      reactions: v.any(),
                      recipient_id: v.any(),
                      sender_email: v.any(),
                      sender_full_name: v.any(),
                      sender_id: v.any(),
                      sender_realm_str: v.any(),
                      stream_id: v.any(),
                      subject: v.any(),
                      submessages: v.any(),
                      timestamp: v.any(),
                      topic_links: v.any(),
                      type: v.any(),
                      flags: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                        ),
                      ),
                    }),
                  ),
                ]),
                v.description(
                  'An object containing details of the message.\n\n**Changes**: New in Zulip 5.0 (feature level 120).\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                raw_content: "**Don't** forget your towel!",
                result: 'success',
                msg: '',
                message: {
                  subject: '',
                  sender_realm_str: 'zulip',
                  type: 'private',
                  content:
                    '<p>Security experts agree that relational algorithms are an interesting new topic in the field of networking, and scholars concur.</p>',
                  flags: ['read'],
                  id: 16,
                  display_recipient: [
                    {
                      id: 4,
                      is_mirror_dummy: false,
                      email: 'hamlet@zulip.com',
                      full_name: 'King Hamlet',
                    },
                    { id: 5, is_mirror_dummy: false, email: 'iago@zulip.com', full_name: 'Iago' },
                    {
                      id: 8,
                      is_mirror_dummy: false,
                      email: 'prospero@zulip.com',
                      full_name: 'Prospero from The Tempest',
                    },
                  ],
                  content_type: 'text/html',
                  is_me_message: false,
                  timestamp: 1527921326,
                  sender_id: 4,
                  sender_full_name: 'King Hamlet',
                  recipient_id: 27,
                  topic_links: [],
                  client: 'ZulipDataImport',
                  avatar_url:
                    'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                  submessages: [],
                  sender_email: 'hamlet@zulip.com',
                  reactions: [],
                },
              },
            ],
          }),
        ),
      ]),
    ),
  deleteMessagesMessageId: oc
    .route({
      method: 'DELETE',
      path: '/messages/{message_id}',
      tags: ['messages'],
      summary: 'Delete a message',
      description:
        'Permanently delete a message.\n\nThis API corresponds to the [delete a message completely][delete-completely]\nfeature documented in the Zulip help center.\n\nA user must be able to access the content of a message in order to delete it.\nSee [channel permissions](/help/channel-permissions) for more information\nabout content access for channel messages. For direct messages, the user\nmust have received or sent the direct message to have content access.\n\nSee [restricting message deletion](/help/restrict-message-editing-and-deletion)\nfor documentation on when users are allowed to delete messages.\n\nThe relevant realm settings in the API that are related to the above linked\ndocumentation on when users are allowed to delete messages are:\n\n- `realm_can_delete_any_message_group`\n- `realm_can_delete_own_message_group`\n- `realm_can_set_delete_message_policy_group`\n- `realm_message_content_delete_limit_seconds`\n\nThe relevant per-channel permission settings in the API that are related to the\nabove linked documentation on when users are allowed to delete messages in a\nspecific channel are:\n\n- `can_delete_any_message_group`\n- `can_delete_own_message_group`\n\nMore details about these realm and channel settings can be found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Prior to Zulip 10.0 (feature level 281), only organization\nadministrators had permission to permanently delete a message.\n\n[delete-completely]: /help/delete-a-message#delete-a-message-completely\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  patchMessagesMessageId: oc
    .route({
      method: 'PATCH',
      path: '/messages/{message_id}',
      tags: ['messages'],
      summary: 'Edit a message',
      description:
        'Update the content, topic, or channel of the message with the specified\nID.\n\nYou can [resolve topics](/help/resolve-a-topic) by editing the topic to\n`✔ {original_topic}` with the `propagate_mode` parameter set to\n`"change_all"`.\n\nSee [configuring message editing][config-message-editing] for detailed\ndocumentation on when users are allowed to edit message content, and\n[restricting moving messages][restrict-move-messages] for detailed\ndocumentation on when users are allowed to change a message\'s topic\nand/or channel.\n\nThe relevant realm settings in the API that are related to the above\nlinked documentation on when users are allowed to update messages are:\n\n- `allow_message_editing`\n- `can_resolve_topics_group`\n- `can_move_messages_between_channels_group`\n- `can_move_messages_between_topics_group`\n- `message_content_edit_limit_seconds`\n- `move_messages_within_stream_limit_seconds`\n- `move_messages_between_streams_limit_seconds`\n\nMore details about these realm settings can be found in the\n[`POST /register`](/api/register-queue) response or in the documentation\nof the [`realm op: update_dict`](/api/get-events#realm-update_dict)\nevent in [`GET /events`](/api/get-events).\n\n**Changes**: Prior to Zulip 10.0 (feature level 367), the permission for\nresolving a topic was managed by `can_move_messages_between_topics_group`.\nAs of this feature level, users belonging to the `can_resolve_topics_group`\nwill have the permission to [resolve topics](/help/resolve-a-topic) in the organization.\n\nIn Zulip 10.0 (feature level 316), `edit_topic_policy`\nwas removed and replaced by `can_move_messages_between_topics_group`\nrealm setting.\n\n**Changes**: In Zulip 10.0 (feature level 310), `move_messages_between_streams_policy`\nwas removed and replaced by `can_move_messages_between_channels_group`\nrealm setting.\n\nPrior to Zulip 7.0 (feature level 172), anyone could add a\ntopic to channel messages without a topic, regardless of the organization\'s\n[topic editing permissions](/help/restrict-moving-messages). As of this\nfeature level, messages without topics have the same restrictions for\ntopic edits as messages with topics.\n\nBefore Zulip 7.0 (feature level 172), by using the `change_all` value for\nthe `propagate_mode` parameter, users could move messages after the\norganization\'s configured time limits for changing a message\'s topic or\nchannel had passed. As of this feature level, the server will [return an\nerror](/api/update-message#response) with `"code":\n"MOVE_MESSAGES_TIME_LIMIT_EXCEEDED"` if users, other than organization\nadministrators or moderators, try to move messages after these time\nlimits have passed.\n\nBefore Zulip 7.0 (feature level 162), users who were not administrators or\nmoderators could only edit topics if the target message was sent within the\nlast 3 days. As of this feature level, that time limit is now controlled by\nthe realm setting `move_messages_within_stream_limit_seconds`. Also at this\nfeature level, a similar time limit for moving messages between channels was\nadded, controlled by the realm setting\n`move_messages_between_streams_limit_seconds`. Previously, all users who\nhad permission to move messages between channels did not have any time limit\nrestrictions when doing so.\n\nBefore Zulip 7.0 (feature level 159), editing channels and topics of messages\nwas forbidden if the realm setting for `allow_message_editing` was `false`,\nregardless of an organization\'s configuration for the realm settings\n`edit_topic_policy` or `move_messages_between_streams_policy`.\n\nBefore Zulip 7.0 (feature level 159), message senders were allowed to edit\nthe topic of their messages indefinitely.\n\nIn Zulip 5.0 (feature level 75), the `edit_topic_policy` realm setting\nwas added, replacing the `allow_community_topic_editing` boolean.\n\nIn Zulip 4.0 (feature level 56), the `move_messages_between_streams_policy`\nrealm setting was added.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n[restrict-move-messages]: /help/restrict-moving-messages\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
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
              detached_uploads: v.pipe(
                v.array(AttachmentSchema),
                v.description(
                  'Details on all files uploaded by the acting user whose only references\nwere removed when editing this message. Clients should ask the acting user\nif they wish to delete the uploaded files returned in this response,\nwhich might otherwise remain visible only in message edit history.\n\nNote that [access to message edit history][edit-history-access]\nis configurable; this detail may be important in presenting the\nquestion clearly to users.\n\nNew in Zulip 10.0 (feature level 285).\n\n[edit-history-access]: /help/restrict-message-edit-history-access\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                detached_uploads: [
                  {
                    id: 3,
                    name: '1253601-1.jpg',
                    path_id: '2/5d/BD5NRptFxPDKY3RUKwhhup8r/1253601-1.jpg',
                    size: 1339060,
                    create_time: 1687984706,
                    message_ids: [],
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postMessagesMessageIdReport: oc
    .route({
      method: 'POST',
      path: '/messages/{message_id}/report',
      tags: ['messages'],
      summary: 'Report a message',
      description:
        'Sends a notification to the organization\'s [moderation request\nchannel](/help/enable-moderation-requests), if it is configured, that\nreports the targeted message for [review and moderation](/help/report-a-message).\n\nClients should check the `moderation_request_channel` realm setting to\ndecide whether to show the option to report messages in the UI.\n\nIf the `report_type` parameter value is `"other"`, the `description`\nparameter is required. Clients should also enforce and communicate this\nbehavior in the UI.\n\n**Changes**: Before Zulip 13.0 (feature level 511), this endpoint\ndid not return an error if the message report failed to be sent to the\nmoderation request channel.\n\nNew in Zulip 11.0 (feature level 382). This API builds on the\n`moderation_request_channel` realm setting, which was added in\nfeature level 331.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  postUserUploads: oc
    .route({
      method: 'POST',
      path: '/user_uploads',
      tags: ['messages'],
      summary: 'Upload a file',
      description:
        "[Upload](/help/share-and-upload-files) a single file and get the corresponding URL.\n\nInitially, only you will be able to access the link. To share the\nuploaded file, you'll need to [send a message][send-message]\ncontaining the resulting link. Users who can already access the link\ncan reshare it with other users by sending additional Zulip messages\ncontaining the link.\n\nThe maximum allowed file size is available in the `max_file_upload_size_mib`\nfield in the [`POST /register`](/api/register-queue) response. Note that\nlarge files (25MB+) may fail to upload using this API endpoint due to\nnetwork-layer timeouts, depending on the quality of your connection to the\nZulip server.\n\nFor uploading larger files, `/api/v1/tus` is an endpoint implementing the\n[`tus` resumable upload protocol](https://tus.io/protocols/resumable-upload),\nwhich supports uploading arbitrarily large files limited only by the server's\n`max_file_upload_size_mib` (Configured via `MAX_FILE_UPLOAD_SIZE` in\n`/etc/zulip/settings.py`). Clients which send authenticated credentials\n(either via browser-based cookies, or API key via `Authorization` header) may\nuse this endpoint to upload files.\n\n**Changes**: The `api/v1/tus` endpoint supporting resumable uploads was\nintroduced in Zulip 10.0 (feature level 296). Previously,\n`max_file_upload_size_mib` was typically 25MB.\n\n[uploaded-files]: /help/manage-your-uploaded-files\n[send-message]: /api/send-message\n",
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
              uri: v.pipe(
                v.string(),
                v.description(
                  'The URL of the uploaded file. Alias of `url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 272). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The URL of the uploaded file.\n\n**Changes**: New in Zulip 9.0 (feature level 272). Previously,\nthis property was only available under the legacy `uri` name.\n',
                ),
              ),
              filename: v.pipe(
                v.string(),
                v.description(
                  'The filename that Zulip stored the upload as. This usually\ndiffers from the basename of the URL when HTML escaping is\nrequired to generate a valid URL.\n\nClients generating a Markdown link to a newly uploaded file\nshould do so by combining the `url` and `filename` fields in the\nresponse as follows: `[{filename}]({url})`, with care taken to\nclean `filename` of `[` and `]` characters that might break\nMarkdown rendering.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                uri: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
                url: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
                filename: 'zulip.txt',
              },
            ],
          }),
        ),
      ]),
    ),
  getThumbnailStatusRealmIdStrFilename: oc
    .route({
      method: 'GET',
      path: '/thumbnail/status/{realm_id_str}/{filename}',
      tags: ['messages'],
      summary: 'Check thumbnail status',
      description:
        'Check whether a thumbnail exists for a specific file uploaded by a user.\nThis endpoint is intended to be polled by clients to determine when\nthumbnail generation is complete.\n\n**Changes**: New in Zulip 12.0 (feature level 479).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        realm_id_str: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        filename: v.string(),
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
            has_thumbnail: v.pipe(
              v.boolean(),
              v.description('A boolean indicating whether the thumbnail exists.\n'),
            ),
          }),
          v.metadata({ examples: [{ msg: '', result: 'success', has_thumbnail: true }] }),
        ),
      ]),
    ),
  getUserUploadsRealmIdStrFilename: oc
    .route({
      method: 'GET',
      path: '/user_uploads/{realm_id_str}/{filename}',
      tags: ['messages'],
      summary: 'Get public temporary URL for an uploaded file',
      description:
        "Get a temporary URL for access to an [uploaded file](/api/upload-file)\nthat doesn't require authentication.\n\nThe `SIGNED_ACCESS_TOKEN_VALIDITY_IN_SECONDS` server setting controls\nthe valid length of time for temporary access, which generally is set\nto a default of 60 seconds. Consumers of this API are expected to\nimmediately request the URL that it returns, and should not store it\nin any way.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        realm_id_str: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        filename: v.string(),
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
              url: v.pipe(
                v.string(),
                v.description(
                  "A temporary URL that can be used to access the uploaded file\nwithout Zulip's normal API authentication.\n",
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: '/user_uploads/temporary/322F32632F39765378464E4C63306D3961396F4970705A4D74424565432F7A756C69702E7478743A316A5053616A3A3938625F44393446466D37357254315F4F414C425A4553464F6A55',
              },
            ],
          }),
        ),
      ]),
    ),
  getUsers: oc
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
    ),
  postUsers: oc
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
    ),
  postUsersUserIdReactivate: oc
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
    .output(JsonSuccessSchema),
  getUsersUserIdStatus: oc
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
    ),
  postUsersUserIdStatus: oc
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
    .output(JsonSuccessSchema),
  getUsersUserIdOrEmailPresence: oc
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
    ),
  getUsersMe: oc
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
    ),
  deleteUsersMe: oc
    .route({
      method: 'DELETE',
      path: '/users/me',
      tags: ['users'],
      summary: 'Deactivate own user',
      description:
        "Deactivates the current user's account. See also the administrative endpoint for\n[deactivating another user](/api/deactivate-user).\n\nThis endpoint is primarily useful to Zulip clients providing a user settings UI.\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postUsersMeApiKeyRegenerate: oc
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
          v.metadata({
            examples: [{ result: 'success', msg: '', api_key: 'a1b2c3d4e5f6g7h8i9j0' }],
          }),
        ),
      ]),
    ),
  getUsersMeAlertWords: oc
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
    ),
  postUsersMeAlertWords: oc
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
    ),
  deleteUsersMeAlertWords: oc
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
    ),
  postUsersMePresence: oc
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
    ),
  deleteUsersMeProfileData: oc
    .route({
      method: 'DELETE',
      path: '/users/me/profile_data',
      tags: ['users'],
      summary: 'Remove your profile data',
      description:
        "Remove the current user's [profile data](/help/edit-your-profile) for\none or more of the [custom profile fields](/help/custom-profile-fields)\nconfigured in the organization.\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  patchUsersMeProfileData: oc
    .route({
      method: 'PATCH',
      path: '/users/me/profile_data',
      tags: ['users'],
      summary: 'Update your profile data',
      description:
        "Update the current user's [profile data](/help/edit-your-profile) for\none or more of the [custom profile fields](/help/custom-profile-fields)\nconfigured in the organization.\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postUsersMeStatus: oc
    .route({
      method: 'POST',
      path: '/users/me/status',
      tags: ['users'],
      summary: 'Update your status',
      description:
        "Change your [status](/help/status-and-availability).\n\nA request to this endpoint will only change the parameters passed.\nFor example, passing just `status_text` requests a change in the status\ntext, but will leave the status emoji unchanged.\n\nClients that wish to set the user's status to a specific value should\npass all supported parameters.\n\n**Changes**: In Zulip 5.0 (feature level 86), added support for\n`emoji_name`, `emoji_code`, and `reaction_type` parameters.\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  getUsersMeStreamIdTopics: oc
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
    ),
  getUsersMeSubscriptions: oc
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
    ),
  postUsersMeSubscriptions: oc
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
    ),
  deleteUsersMeSubscriptions: oc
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
    ),
  patchUsersMeSubscriptionsMutedTopics: oc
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
    .output(JsonSuccessSchema),
  postMobilePushTestNotification: oc
    .route({
      method: 'POST',
      path: '/mobile_push/test_notification',
      tags: ['mobile'],
      summary: 'Send a test notification to mobile device(s)',
      description:
        "Trigger sending a test push notification to the user's\nselected mobile device or all of their mobile devices.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 420).\nClients connecting to newer servers and with E2EE push\nnotifications support should use the\n[Send an E2EE test notification to mobile device(s)](/api/e2ee-test-notify)\nendpoint, as this endpoint will be removed in a future release.\n\nStarting with Zulip 8.0 (feature level 234), test\nnotifications sent via this endpoint use `test` rather than\n`test-by-device-token` in the `event` field. Also, as of this\nfeature level, all mobile push notifications now include a\n`realm_name` field.\n\nNew in Zulip 8.0 (feature level 217).\n",
      deprecated: true,
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postMobilePushE2eeTestNotification: oc
    .route({
      method: 'POST',
      path: '/mobile_push/e2ee/test_notification',
      tags: ['mobile'],
      summary: 'Send an E2EE test notification to mobile device(s)',
      description:
        "Trigger sending an end-to-end encrypted (E2EE) test push notification\nto the user's selected mobile device or all of their mobile devices.\n\n**Changes**: New in Zulip 11.0 (feature level 420).\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postMobilePushRegister: oc
    .route({
      method: 'POST',
      path: '/mobile_push/register',
      tags: ['mobile'],
      summary: 'Register E2EE push device',
      description:
        "Register a device to receive end-to-end encrypted mobile push notifications,\nor update such a registration.\n\nTo perform an initial registration, clients must provide both the\npush key fields (`push_key` and `push_key_id`) and the token fields\n(`token_kind`, `token_id`, `bouncer_public_key`, and `encrypted_push_registration`).\n\nOnce registered, clients should use this endpoint to rotate `push_key` or\nFCM/APNs provided token:\n\n- **Rotate push key**: Provide only the push key fields.\n- **Rotate token**: Provide only the token fields.\n\nOn a successful registration, the server automatically removes\nany legacy push device registration with a matching token for\nthe user. For self-hosted servers, if removing the legacy\nregistration from the push notification bouncer fails (e.g.,\ndue to a network error), legacy notifications to that token\nwill continue until all of the user's legacy registrations\nhave been removed from the local server, at which point the\nserver will stop sending legacy notification requests to the\nbouncer entirely.\n\n**Changes**: In Zulip 12.0 (feature level 483),\nthe server began automatically removing legacy registrations\nwith a matching token on successful E2EE registration.\n\nIn Zulip 12.0 (feature level 468), the endpoint was significantly\nredesigned to support rotation of `push_key` and token provided by FCM/APNs.\n\nNew in Zulip 11.0 (feature level 406).\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postRemotesPushE2eeRegister: oc
    .route({
      method: 'POST',
      path: '/remotes/push/e2ee/register',
      tags: ['mobile'],
      summary: 'Register E2EE push device to bouncer',
      description:
        'Register a push device to bouncer to receive end-to-end encrypted\nmobile push notifications.\n\nSelf-hosted servers use this endpoint to asynchronously register\na push device to the bouncer server after receiving a request from\nthe mobile client to [register E2EE push device](/api/register-push-device).\n\nIt is not meant to be used by mobile clients directly.\n\n**Changes**: New in Zulip 11.0 (feature level 406).\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postRegisterClientDevice: oc
    .route({
      method: 'POST',
      path: '/register_client_device',
      tags: ['mobile'],
      summary: 'Register a logged-in device',
      description:
        'Logged-in mobile devices use this endpoint as an initial step to\nregister themselves, before registering for E2EE push notifications.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n',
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
            device_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID of the newly registered device.\n'),
            ),
          }),
          v.metadata({ examples: [{ msg: '', device_id: 2, result: 'success' }] }),
        ),
      ]),
    ),
  postRemoveClientDevice: oc
    .route({
      method: 'POST',
      path: '/remove_client_device',
      tags: ['mobile'],
      summary: 'Remove a registered device',
      description:
        'Mobile devices use this endpoint to remove their device record\nregistered using [`POST /register_client_device`](/api/register-client-device)\nwhen the user logs out.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 470).\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postUserTopics: oc
    .route({
      method: 'POST',
      path: '/user_topics',
      tags: ['channels'],
      summary: 'Update personal preferences for a topic',
      description:
        "This endpoint is used to update the personal preferences for a topic,\nsuch as the topic's visibility policy, which is used to implement\n[mute a topic](/help/mute-a-topic) and related features.\n\nThis endpoint can be used to update the visibility policy for the single\nchannel and topic pair indicated by the parameters for a user.\n\n**Changes**: New in Zulip 7.0 (feature level 170). Previously,\ntoggling whether a topic was muted or unmuted was managed by the\n[PATCH /users/me/subscriptions/muted_topics](/api/mute-topic) endpoint.\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postUsersMeMutedUsersMutedUserId: oc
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
    .output(JsonSuccessSchema),
  deleteUsersMeMutedUsersMutedUserId: oc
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
    .output(JsonSuccessSchema),
  postUsersMeApnsDeviceToken: oc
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
    .output(JsonSuccessSchema),
  deleteUsersMeApnsDeviceToken: oc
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
    .output(JsonSuccessSchema),
  postUsersMeAndroidGcmRegId: oc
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
    .output(JsonSuccessSchema),
  deleteUsersMeAndroidGcmRegId: oc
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
    .output(JsonSuccessSchema),
  getUsersUserIdSubscriptionsStreamId: oc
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
    ),
  getUsersUserIdChannels: oc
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
    ),
  postRealmEmojiEmojiName: oc
    .route({
      method: 'POST',
      path: '/realm/emoji/{emoji_name}',
      tags: ['server_and_organizations'],
      summary: 'Upload custom emoji',
      description:
        "This endpoint is used to upload a custom emoji for use in the user's\norganization. Access to this endpoint depends on the\n[organization's configuration](https://zulip.com/help/custom-emoji#change-who-can-add-custom-emoji).\n",
      successDescription: 'Success.',
    })
    .input(v.object({ emoji_name: v.string() }))
    .output(JsonSuccessSchema),
  deleteRealmEmojiEmojiName: oc
    .route({
      method: 'DELETE',
      path: '/realm/emoji/{emoji_name}',
      tags: ['server_and_organizations'],
      summary: 'Deactivate custom emoji',
      description:
        "[Deactivate a custom emoji](/help/custom-emoji#deactivate-custom-emoji) from\nthe user's organization.\n\nUsers can only deactivate custom emoji that they added themselves except for\norganization administrators, who can deactivate any custom emoji.\n\nNote that deactivated emoji will still be visible in old messages, reactions,\nuser statuses and channel descriptions.\n\n**Changes**: Before Zulip 8.0 (feature level 190), this endpoint returned an\nHTTP status code of 400 when the emoji did not exist, instead of 404.\n",
      successDescription: 'Success.',
    })
    .input(v.object({ emoji_name: v.string() }))
    .output(JsonSuccessSchema),
  getRealmEmoji: oc
    .route({
      method: 'GET',
      path: '/realm/emoji',
      tags: ['server_and_organizations'],
      summary: 'Get all custom emoji',
      description: "Get all the custom emoji in the user's organization.\n",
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
              emoji: v.pipe(
                v.record(v.string(), RealmEmojiSchema),
                v.description(
                  'An object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                emoji: {
                  '1': {
                    id: '1',
                    name: 'green_tick',
                    source_url: '/user_avatars/1/emoji/images/1.png',
                    deactivated: false,
                    author_id: 5,
                  },
                },
              },
            ],
          }),
        ),
      ]),
    ),
  getRealmPresence: oc
    .route({
      method: 'GET',
      path: '/realm/presence',
      tags: ['server_and_organizations'],
      summary: 'Get presence of all users',
      description:
        'Get the presence information of all the users in an organization.\n\nIf the `CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level\nsetting is set to `true`, presence information of only accessible\nusers are returned.\n\nComplete Zulip apps are recommended to fetch presence\ninformation when they post their own state using the [`POST\n/presence`](/api/update-presence) API endpoint.\n',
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
              server_timestamp: v.pipe(
                v.number(),
                v.description(
                  'The time when the server fetched the `presences` data included\nin the response.\n',
                ),
              ),
              presences: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.record(v.string(), LegacyPresenceFormatSchema),
                    v.description(
                      "`{user_email}`: Object containing the details of a user's presence.\nThe object's key is the user's Zulip API email.\n",
                    ),
                  ),
                ),
                v.description(
                  'A dictionary where each entry describes the presence details\nof a user in the Zulip organization.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                presences: {
                  'iago@zulip.com': {
                    website: {
                      client: 'website',
                      pushable: false,
                      status: 'active',
                      timestamp: 1656958485,
                    },
                    aggregated: { client: 'website', status: 'active', timestamp: 1656958485 },
                  },
                },
                result: 'success',
                server_timestamp: 1656958539.6287155,
              },
            ],
          }),
        ),
      ]),
    ),
  getRealmDomains: oc
    .route({
      method: 'GET',
      path: '/realm/domains',
      tags: ['server_and_organizations'],
      summary: 'Get allowed domains',
      description:
        'Get the set of allowed domains configured in the organization for user\naccount email addresses.\n\nAs each Zulip user account is associated with an email address, organization\nowners can [restrict new account creation (and email\nchanges)](/help/restrict-account-creation) to email addresses with these\ndomains.\n',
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
              domains: v.pipe(
                v.array(RealmDomainSchema),
                v.description(
                  'A list of objects containing details of each domain allowed\nfor user account email addresses.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                domains: [{ domain: 'example.com', allow_subdomains: false }],
              },
            ],
          }),
        ),
      ]),
    ),
  postRealmDomains: oc
    .route({
      method: 'POST',
      path: '/realm/domains',
      tags: ['server_and_organizations'],
      summary: 'Add an allowed domain',
      description:
        'Add a domain to the set of allowed domains configured in the organization\nfor [user account email addresses](/help/restrict-account-creation).\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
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
              new_domain: v.pipe(
                v.array(v.union([v.pipe(v.number(), v.integer()), v.string()])),
                v.description(
                  'An array containing the ID of the newly added domain\nand the submitted domain name string.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [{ result: 'success', msg: '', new_domain: [1, 'example.com'] }],
          }),
        ),
      ]),
    ),
  deleteRealmDomainsDomain: oc
    .route({
      method: 'DELETE',
      path: '/realm/domains/{domain}',
      tags: ['server_and_organizations'],
      summary: 'Remove an allowed domain',
      description:
        'Remove the specified domain from the set of allowed domains configured in\nthe organization for [user account email addresses](/help/restrict-account-creation).\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
      successDescription: 'Success.',
    })
    .input(v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(JsonSuccessSchema),
  patchRealmDomainsDomain: oc
    .route({
      method: 'PATCH',
      path: '/realm/domains/{domain}',
      tags: ['server_and_organizations'],
      summary: 'Update an allowed domain',
      description:
        'Update whether subdomains are allowed in [user account email\naddresses](/help/restrict-account-creation) for the specified domain.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
      successDescription: 'Success.',
    })
    .input(v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(JsonSuccessSchema),
  postRealmDeactivate: oc
    .route({
      method: 'POST',
      path: '/realm/deactivate',
      tags: ['server_and_organizations'],
      summary: 'Deactivate an organization',
      description:
        '[Deactivate an organization](/help/deactivate-your-organization) on the\nZulip server. Deactivating an organization immediately logs out all of\nits users and prevents them from logging in again.\n\nA deactivated organization can be reactivated via a [management\ncommand](https://zulip.readthedocs.io/en/latest/production/management-commands.html),\nunless its data has been permanently deleted (see the\n[`deletion_delay_days` parameter](/api/deactivate-realm#parameter-deletion_delay_days)\nbelow).\n\nThis endpoint is primarily useful for Zulip servers that host\n[multiple organizations](https://zulip.readthedocs.io/en/latest/production/multiple-organizations.html).\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  getRealmProfileFields: oc
    .route({
      method: 'GET',
      path: '/realm/profile_fields',
      tags: ['server_and_organizations'],
      summary: 'Get all custom profile fields',
      description:
        "Get all the [custom profile fields](/help/custom-profile-fields)\nconfigured for the user's organization.\n",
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
              custom_fields: v.pipe(
                v.array(CustomProfileFieldSchema),
                v.description(
                  'An array containing all the custom profile fields defined in this\nZulip organization.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                custom_fields: [
                  {
                    id: 1,
                    name: 'Phone number',
                    type: 1,
                    hint: '',
                    field_data: '',
                    order: 1,
                    required: true,
                    editable_by_user: false,
                  },
                  {
                    id: 2,
                    name: 'Biography',
                    type: 2,
                    hint: 'What are you known for?',
                    field_data: '',
                    order: 2,
                    required: true,
                    editable_by_user: true,
                  },
                  {
                    id: 3,
                    name: 'Favorite food',
                    type: 1,
                    hint: "Or drink, if you'd prefer",
                    field_data: '',
                    order: 3,
                    required: false,
                    editable_by_user: true,
                  },
                  {
                    id: 4,
                    name: 'Favorite editor',
                    type: 3,
                    hint: '',
                    field_data: '{"0":{"text":"Vim","order":"1"},"1":{"text":"Emacs","order":"2"}}',
                    order: 4,
                    display_in_profile_summary: true,
                    required: true,
                    editable_by_user: true,
                  },
                  {
                    id: 5,
                    name: 'Birthday',
                    type: 4,
                    hint: '',
                    field_data: '',
                    order: 5,
                    required: false,
                    editable_by_user: false,
                  },
                  {
                    id: 6,
                    name: 'Favorite website',
                    type: 5,
                    hint: "Or your personal blog's URL",
                    field_data: '',
                    order: 6,
                    display_in_profile_summary: true,
                    required: false,
                    editable_by_user: true,
                  },
                  {
                    id: 7,
                    name: 'Mentor',
                    type: 6,
                    hint: '',
                    field_data: '',
                    order: 7,
                    required: true,
                    editable_by_user: false,
                  },
                  {
                    id: 8,
                    name: 'GitHub',
                    type: 7,
                    hint: 'Enter your GitHub username',
                    field_data: '{"subtype":"github"}',
                    order: 8,
                    required: true,
                    editable_by_user: true,
                    use_for_user_matching: true,
                  },
                  {
                    id: 9,
                    name: 'Pronouns',
                    type: 8,
                    hint: 'What pronouns should people use to refer to you?',
                    order: 9,
                    required: false,
                    editable_by_user: true,
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postRealmProfileFields: oc
    .route({
      method: 'POST',
      path: '/realm/profile_fields',
      tags: ['server_and_organizations'],
      summary: 'Create a custom profile field',
      description:
        "[Create a custom profile field](/help/custom-profile-fields#add-a-custom-profile-field) in the user's organization.\n",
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
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID for the custom profile field.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '', id: 9 }] }),
        ),
      ]),
    ),
  patchRealmProfileFields: oc
    .route({
      method: 'PATCH',
      path: '/realm/profile_fields',
      tags: ['server_and_organizations'],
      summary: 'Reorder custom profile fields',
      description:
        "Reorder the custom profile fields in the user's organization.\n\nCustom profile fields are displayed in Zulip UI widgets in order; this\nendpoint allows administrative settings UI to change the field ordering.\n\nThis endpoint is used to implement the dragging feature described in the\n[custom profile fields documentation](/help/custom-profile-fields).\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  deleteRealmProfileFieldsFieldId: oc
    .route({
      method: 'DELETE',
      path: '/realm/profile_fields/{field_id}',
      tags: ['server_and_organizations'],
      summary: 'Delete a custom profile field',
      description:
        "Delete a [custom profile field](/help/custom-profile-fields) in\nthe user's organization.\n\nThis will also permanently delete any value configured for the\ncustom profile field from every user profile in the database.\nTherefore, it's recommended that clients warn the active user of\nthe related data removal before submitting the request, e.g.,\nnotify them of how many users will have their profile data\ndeleted as a result of deleting the custom profile field.\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        field_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  patchRealmProfileFieldsFieldId: oc
    .route({
      method: 'PATCH',
      path: '/realm/profile_fields/{field_id}',
      tags: ['server_and_organizations'],
      summary: 'Update a custom profile field',
      description:
        "Update the configuration of a\n[custom profile field](/help/custom-profile-fields) in the user's\norganization.\n\nThe [type](/api/create-custom-profile-field#parameter-field_type)\nof a custom profile field cannot be changed.\n\nAt most, 2 custom profile fields can have\n[`display_in_profile_summary`](/api/update-custom-profile-field#parameter-display_in_profile_summary)\nset to `true` in an organization.\n\nFor custom profile fields with type 7 (External account) that use\none of Zulip's configured default external account providers\n(e.g., GitHub, LinkedIn, etc.), the field's\n[`name`](/api/update-custom-profile-field#parameter-name),\n[`hint`](/api/update-custom-profile-field#parameter-hint), and\n[`field_data`](/api/update-custom-profile-field#parameter-field_data)\ncannot be changed, and attempting to do so will return an error.\n\n**Changes**: Before Zulip 9.0 (feature level 252), the `name`,\n`hint`, `field_data`, `required` and `display_in_profile_summary`\nparameters were all required in every request, even when their\nvalues were unchanged.\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        field_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  patchRealmUserSettingsDefaults: oc
    .route({
      method: 'PATCH',
      path: '/realm/user_settings_defaults',
      tags: ['server_and_organizations'],
      summary: 'Update realm-level defaults of user settings',
      description:
        "Change the [default values of settings][new-user-defaults] for new users\njoining the organization. Essentially all\n[personal preference settings](/api/update-settings) are supported.\n\nThis feature can be invaluable for customizing Zulip's default\nsettings for notifications or UI to be appropriate for how the\norganization is using Zulip. (Note that this only supports\npersonal preference settings, like when to send push\nnotifications or what emoji set to use, not profile or\nidentity settings that naturally should be different for each user).\n\nNote that this endpoint cannot, at present, be used to modify\nsettings for existing users in any way.\n\n**Changes**: Removed `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nNew in Zulip 5.0 (feature level 96). If any parameters sent in the\nrequest are not supported by this endpoint, an\n[`ignored_parameters_unsupported`][ignored-parameters] array will\nbe returned in the JSON success response.\n\n[new-user-defaults]: /help/configure-default-new-user-settings\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n",
      successDescription: 'Success.',
    })
    .output(IgnoredParametersSuccessSchema),
  postUsersMeAvatar: oc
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
    ),
  deleteUsersMeAvatar: oc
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
    ),
  postUsersMeSubscriptionsProperties: oc
    .route({
      method: 'POST',
      path: '/users/me/subscriptions/properties',
      tags: ['channels'],
      summary: 'Bulk update subscription settings',
      description:
        "Update the current user's personal settings for channels they are\nsubscribed to. These settings include [color](/help/change-the-color-of-a-channel),\n[muting](/help/mute-a-channel), [pinning](/help/pin-a-channel)\nand [per-channel notification settings](/help/channel-notifications).\n\nThere is a single channel alternative to this bulk endpoint:\n[`POST /users/me/subscriptions/{stream_id}`](/api/update-subscription-property).\n\n**Changes**: Prior to Zulip 5.0 (feature level 111), the response object\nincluded the `subscription_data` in the request. The endpoint now returns\nthe more ergonomic [`ignored_parameters_unsupported`][ignored-parameters]\narray instead.\n\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n",
      successDescription: 'Success.',
    })
    .output(IgnoredParametersSuccessSchema),
  patchUsersMeSubscriptionsStreamId: oc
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
    .output(JsonSuccessSchema),
  getUsersEmail: oc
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
    ),
  patchUsersEmail: oc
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
    .output(JsonSuccessSchema),
  getUsersUserId: oc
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
    ),
  deleteUsersUserId: oc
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
    .output(JsonSuccessSchema),
  patchUsersUserId: oc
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
    .output(JsonSuccessSchema),
  getRealmLinkifiers: oc
    .route({
      method: 'GET',
      path: '/realm/linkifiers',
      tags: ['server_and_organizations'],
      summary: 'Get linkifiers',
      description:
        "List all of an organization's configured\n[linkifiers](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n\n**Changes**: New in Zulip 4.0 (feature level 54). On older versions,\na similar `GET /realm/filters` endpoint was available with each entry in\na `[pattern, url_format, id]` tuple format.\n",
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
              linkifiers: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      pattern: v.pipe(
                        v.string(),
                        v.description(
                          'The string regex pattern which represents the pattern that\nshould be linkified by this linkifier.\n',
                        ),
                      ),
                      url_template: v.pipe(
                        v.string(),
                        v.description(
                          'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant\nURL template to be used for linkifying matches.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                        ),
                      ),
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The ID of the linkifier.\n'),
                      ),
                      example_input: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
                        ),
                      ),
                      reverse_template: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
                        ),
                      ),
                      alternative_url_templates: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'An ordered array of objects, where each object\ndescribes a linkifier.\n\nClients should always process linkifiers in the order given;\nthis is important if the realm has linkifiers with overlapping\npatterns. The order can be modified using [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                linkifiers: [
                  {
                    pattern: '#(?P<id>[0-9]+)',
                    url_template: 'https://github.com/zulip/zulip/issues/{id}',
                    id: 1,
                    example_input: '#1234',
                    reverse_template: '#{id}',
                    alternative_url_templates: ['https://github.com/zulip/zulip/pull/{id}'],
                  },
                ],
                result: 'success',
              },
            ],
          }),
        ),
      ]),
    ),
  patchRealmLinkifiers: oc
    .route({
      method: 'PATCH',
      path: '/realm/linkifiers',
      tags: ['server_and_organizations'],
      summary: 'Reorder linkifiers',
      description:
        "Change the order that the regular expression patterns in the organization's\n[linkifiers](/help/add-a-custom-linkifier) are matched in messages and topics.\nUseful when defining linkifiers with overlapping patterns.\n\n**Changes**: New in Zulip 8.0 (feature level 202). Before this feature level,\nlinkifiers were always processed in order by ID, which meant users would\nneed to delete and recreate them to reorder the list of linkifiers.\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postRealmFilters: oc
    .route({
      method: 'POST',
      path: '/realm/filters',
      tags: ['server_and_organizations'],
      summary: 'Add a linkifier',
      description:
        'Configure [linkifiers](/help/add-a-custom-linkifier),\nregular expression patterns that are automatically linkified when they\nappear in messages and topics.\n',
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
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The numeric ID assigned to this filter.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ id: 42, result: 'success', msg: '' }] }),
        ),
      ]),
    ),
  deleteRealmFiltersFilterId: oc
    .route({
      method: 'DELETE',
      path: '/realm/filters/{filter_id}',
      tags: ['server_and_organizations'],
      summary: 'Remove a linkifier',
      description:
        'Remove [linkifiers](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  patchRealmFiltersFilterId: oc
    .route({
      method: 'PATCH',
      path: '/realm/filters/{filter_id}',
      tags: ['server_and_organizations'],
      summary: 'Update a linkifier',
      description:
        'Update a [linkifier](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n\n**Changes**: New in Zulip 4.0 (feature level 57).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  postRealmPlaygrounds: oc
    .route({
      method: 'POST',
      path: '/realm/playgrounds',
      tags: ['server_and_organizations'],
      summary: 'Add a code playground',
      description:
        'Configure [code playgrounds](/help/code-blocks#code-playgrounds) for the organization.\n\n**Changes**: New in Zulip 4.0 (feature level 49). A parameter encoding bug was\nfixed in Zulip 4.0 (feature level 57).\n',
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
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The numeric ID assigned to this playground.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ id: 1, result: 'success', msg: '' }] }),
        ),
      ]),
    ),
  deleteRealmPlaygroundsPlaygroundId: oc
    .route({
      method: 'DELETE',
      path: '/realm/playgrounds/{playground_id}',
      tags: ['server_and_organizations'],
      summary: 'Remove a code playground',
      description:
        'Remove a [code playground](/help/code-blocks#code-playgrounds) previously\nconfigured for an organization.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        playground_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  deleteExportRealmExportId: oc
    .route({
      method: 'DELETE',
      path: '/export/realm/{export_id}',
      tags: ['server_and_organizations'],
      summary: 'Delete a data export',
      description:
        "Delete a completed public or standard [data export][export-data]\nof the organization.\n\nData exports that happened on a previous server (i.e., an export\nwith `\"export_from_prior_server\": true` in the\n[`GET /export/realm`](/api/get-realm-exports#response) response)\ncannot be deleted using this endpoint, since their tarball is no\nlonger stored on this server; attempting to do so fails with\nthe same error as for an export that has already been deleted.\n\nThis endpoint's success response does not describe the resulting\nstate of the organization's data exports. Clients should rely\non the [`realm_export` event](/api/get-events#realm_export),\nwhich every organization administrator receives whenever a\ndata export's state changes, for the current state of an\norganization's data exports.\n\n**Changes**: Prior to Zulip 13.0 (feature level 506), data\nexports without a tarball stored on this server had no\ndedicated status, so attempting to delete one resulted in an\nunexpected error. Starting at that feature level, such a\ndelete attempt instead fails cleanly, as described above. This\nchange was also backported to the Zulip 12.x series, at\nfeature level 499.\n\nNew in Zulip 2.1.\n\n[export-data]: /help/export-your-organization#export-data-in-an-importable-format\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        export_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getExportRealm: oc
    .route({
      method: 'GET',
      path: '/export/realm',
      tags: ['server_and_organizations'],
      summary: 'Get all data exports',
      description:
        'Fetch all the public and standard [data exports][export-data]\nof the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 304), only\npublic data exports could be fetched using this endpoint.\n\nNew in Zulip 2.1.\n\n[export-data]: /help/export-your-organization#export-data-in-an-importable-format\n',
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
              exports: v.pipe(
                v.array(RealmExportSchema),
                v.description(
                  'An array of dictionaries where each dictionary contains\ndetails about a data export of the organization.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                exports: [
                  {
                    acting_user_id: 11,
                    deleted_timestamp: null,
                    export_type: 'public',
                    export_time: 1722243168.134179,
                    export_url:
                      'http://example.zulipchat.com/user_avatars/exports/2/FprbwiF0c_sCN0O-rf-ryFtc/zulip-export-example-2024-07-29-10-12-48-p6yuxc45.tar.gz',
                    id: 323,
                    failed_timestamp: null,
                    pending: false,
                    export_from_prior_server: false,
                  },
                ],
                msg: '',
                result: 'success',
              },
            ],
          }),
        ),
      ]),
    ),
  postExportRealm: oc
    .route({
      method: 'POST',
      path: '/export/realm',
      tags: ['server_and_organizations'],
      summary: 'Create a data export',
      description:
        "!!! warn \"\"\n\n    **Note**: If you're the administrator of a self-hosted installation,\n    you may be looking for the documentation on [server data export and\n    import][data-export] or [server backups][backups].\n\nCreate a public or a standard [data export][export-data] of the\norganization.\n\nThis endpoint only queues the data export; it does not wait for\nthe export to complete, which depending on the size of the\norganization can take anywhere from seconds to an hour.\nTherefore, this endpoint's success response does not describe\nthe outcome of the export.\n\nTo find out the outcome of the export, clients should rely on the\n[`realm_export` event](/api/get-events#realm_export), which is\nwhich is sent to every organization administrator immediately\nwhen the export is requested, and again once it completes or\nfails. Additionally, when the export succeeds, the user who\nrequested it will receive a direct message from the Notification\nBot with a link to the organization's data exports panel, where\nthe export can be downloaded.\n\n**Changes**: Prior to Zulip 10.0 (feature level 304), only public\ndata exports could be created using this endpoint.\n\nNew in Zulip 2.1.\n\n[export-data]: /help/export-your-organization#export-data-in-an-importable-format\n[data-export]: https://zulip.readthedocs.io/en/stable/production/export-and-import.html#data-export\n[backups]: https://zulip.readthedocs.io/en/stable/production/export-and-import.html#backups\n",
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
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The ID of the data export created.\n\n**Changes**: New in Zulip 7.0 (feature level 182).\n',
                ),
              ),
            }),
          ),
          v.metadata({ examples: [{ id: 1, result: 'success', msg: '' }] }),
        ),
      ]),
    ),
  getExportRealmConsents: oc
    .route({
      method: 'GET',
      path: '/export/realm/consents',
      tags: ['server_and_organizations'],
      summary: 'Get data export consent state',
      description:
        'Fetches which users have [consented](/help/export-your-organization#configure-whether-administrators-can-export-your-private-data)\nfor their private data to be exported by organization administrators.\n\n**Changes**: Changes in Zulip 12.0 (feature level 430). Added an\ninteger field `email_address_visibility` to the objects in the\n`export_consents` array.\n\nNew in Zulip 10.0 (feature level 295).\n',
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
              export_consents: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      user_id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The user ID.\n'),
                      ),
                      consented: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the user has consented for their private data export.\n',
                        ),
                      ),
                      email_address_visibility: EmailAddressVisibilitySchema,
                    }),
                  ),
                ),
                v.description(
                  'An array of objects where each object contains a user ID, whether the\nuser has consented for their private data to be exported, and their\nemail visibility policy.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                export_consents: [
                  { user_id: 11, consented: true, email_address_visibility: 1 },
                  { user_id: 6, consented: false, email_address_visibility: 2 },
                ],
                msg: '',
                result: 'success',
              },
            ],
          }),
        ),
      ]),
    ),
  getInvites: oc
    .route({
      method: 'GET',
      path: '/invites',
      tags: ['invites'],
      summary: 'Get all invitations',
      description:
        'Fetch all unexpired [invitations](/help/invite-new-users) (i.e. email\ninvitations and reusable invitation links) that can be managed by the user.\n\nNote that administrators can manage invitations that were created by other users.\n\n**Changes**: Prior to Zulip 8.0 (feature level 209), non-admin users could\nonly create email invitations, and therefore the response would never include\nreusable invitation links for these users.\n',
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
              invites: v.pipe(
                v.array(InviteSchema),
                v.description(
                  'An array of objects, each representing a single unexpired\n[invitation](/help/invite-new-users).\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                invites: [
                  {
                    email: 'example@zulip.com',
                    expiry_date: null,
                    id: 1,
                    invited: 1710606654,
                    invited_as: 200,
                    invited_by_user_id: 9,
                    notify_referrer_on_join: true,
                    is_multiuse: false,
                  },
                  {
                    expiry_date: 1711463862,
                    id: 1,
                    invited: 1710599862,
                    invited_as: 400,
                    invited_by_user_id: 9,
                    is_multiuse: true,
                    notify_referrer_on_join: true,
                    link_url: 'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  postInvites: oc
    .route({
      method: 'POST',
      path: '/invites',
      tags: ['invites'],
      summary: 'Send invitations',
      description:
        'Send [invitations](/help/invite-new-users) to specified email addresses.\n\n**Changes**: In Zulip 6.0 (feature level 126), the `invite_expires_in_days`\nparameter was removed and replaced by `invite_expires_in_minutes`.\n\nIn Zulip 5.0 (feature level 117), added support for passing `null` as\nthe `invite_expires_in_days` parameter to request an invitation that never\nexpires.\n\nIn Zulip 5.0 (feature level 96), the `invite_expires_in_days` parameter was\nadded which specified the number of days before the invitation would expire.\n',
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
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success' }] }),
        ),
      ]),
    ),
  postInvitesMultiuse: oc
    .route({
      method: 'POST',
      path: '/invites/multiuse',
      tags: ['invites'],
      summary: 'Create a reusable invitation link',
      description:
        'Create a [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nwhich can be used to invite new users to the organization.\n\n**Changes**: In Zulip 8.0 (feature level 209), added support for non-admin\nusers [with permission](/help/restrict-account-creation#change-who-can-send-invitations)\nto use this endpoint. Previously, it was restricted to administrators only.\n\nIn Zulip 6.0 (feature level 126), the `invite_expires_in_days`\nparameter was removed and replaced by `invite_expires_in_minutes`.\n\nIn Zulip 5.0 (feature level 117), added support for passing `null` as\nthe `invite_expires_in_days` parameter to request an invitation that never\nexpires.\n\nIn Zulip 5.0 (feature level 96), the `invite_expires_in_days` parameter was\nadded which specified the number of days before the invitation would expire.\n',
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
              invite_link: v.pipe(
                v.string(),
                v.description(
                  'The URL of the [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nthat was created by this request.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                invite_link: 'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
              },
            ],
          }),
        ),
      ]),
    ),
  deleteInvitesInviteId: oc
    .route({
      method: 'DELETE',
      path: '/invites/{invite_id}',
      tags: ['invites'],
      summary: 'Revoke an email invitation',
      description:
        'Revoke an [email invitation](/help/invite-new-users#send-email-invitations).\n\nA user can only revoke [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        invite_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  deleteInvitesMultiuseInviteId: oc
    .route({
      method: 'DELETE',
      path: '/invites/multiuse/{invite_id}',
      tags: ['invites'],
      summary: 'Revoke a reusable invitation link',
      description:
        'Revoke a [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link).\n\nA user can only revoke [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n\n**Changes**: Prior to Zulip 8.0 (feature level 209), only organization\nadministrators were able to create and revoke reusable invitation links.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        invite_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  postInvitesInviteIdResend: oc
    .route({
      method: 'POST',
      path: '/invites/{invite_id}/resend',
      tags: ['invites'],
      summary: 'Resend an email invitation',
      description:
        'Resend an [email invitation](/help/invite-new-users#send-email-invitations).\n\nA user can only resend [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        invite_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  postRealmTestWelcomeBotCustomMessage: oc
    .route({
      method: 'POST',
      path: '/realm/test_welcome_bot_custom_message',
      tags: ['server_and_organizations'],
      summary: 'Test welcome bot custom message',
      description:
        'Sends a test Welcome Bot custom message to the acting administrator.\nThis allows administrators to preview how the custom welcome message will\nappear when received by new users upon joining the organization.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n',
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
              message_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The message_id of the test welcome bot custom message.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '', message_id: 1 }] }),
        ),
      ]),
    ),
  postRegister: oc
    .route({
      method: 'POST',
      path: '/register',
      tags: ['real_time_events'],
      summary: 'Register an event queue',
      description:
        'This powerful endpoint can be used to register a Zulip "event queue"\n(subscribed to certain types of "events", or updates to the messages\nand other Zulip data the current user has access to), as well as to\nfetch the current state of that data.\n\n(`register` also powers the `call_on_each_event` Python API, and is\nintended primarily for complex applications for which the more convenient\n`call_on_each_event` API is insufficient).\n\nThis endpoint returns a `queue_id` and a `last_event_id`; these can be\nused in subsequent calls to the\n["events" endpoint](/api/get-events) to request events from\nthe Zulip server using long-polling.\n\nThe server will queue events for up to `idle_queue_timeout_secs`\nseconds of inactivity. After that timeout, your event queue will be\ngarbage-collected. The server will send `heartbeat` events\nevery minute, which makes it easy to implement a robust client that\ndoes not miss events unless the client loses network connectivity\nwith the Zulip server for longer than the configured timeout.\n\nOnce the server garbage-collects your event queue, the server will\n[return an error](/api/get-events#bad_event_queue_id-errors)\nwith a code of `BAD_EVENT_QUEUE_ID` if you try to fetch events from\nthe event queue. Your software will need to handle that error\ncondition by re-initializing itself (e.g. this is what triggers your\nbrowser reloading the Zulip web app when your laptop comes back online\nafter being offline for more than `idle_queue_timeout_secs` seconds).\n\nWhen prototyping with this API, we recommend first calling `register`\nwith no `event_types` parameter to see all the available data from all\nsupported event types. Before using your client in production, you\nshould set appropriate `event_types` and `fetch_event_types` filters\nso that your client only requests the data it needs. A few minutes\ndoing this often saves 90% of the total bandwidth and other resources\nconsumed by a client using this API.\n\nSee the [events system developer documentation][events-system-docs]\nif you need deeper details about how the Zulip event queue system\nworks, avoids clients needing to worry about large classes of\npotentially messy races, etc.\n\n**Changes**: New in Zulip 12.0 (feature level 481),\nthe `idle_queue_timeout` request parameter and `idle_queue_timeout_secs`\nresponse field were added to allow clients to configure\nhow long the server keeps an event queue alive during inactivity.\n\nRemoved `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nBefore Zulip 7.0 (feature level 183), the\n`realm_community_topic_editing_limit_seconds` property\nwas returned by the response. It was removed because it\nhad not been in use since the realm setting\n`move_messages_within_stream_limit_seconds` was introduced\nin feature level 162.\n\nIn Zulip 7.0 (feature level 163), the realm setting\n`email_address_visibility` was removed. It was replaced by a [user\nsetting](/api/update-settings#parameter-email_address_visibility) with\na [realm user default][user-defaults], with the encoding of different\nvalues preserved. Clients can support all versions by supporting the\ncurrent API and treating every user as having the realm\'s\n`email_address_visibility` value.\n\n[user-defaults]: /api/update-realm-user-settings-defaults#parameter-email_address_visibility\n[events-system-docs]: https://zulip.readthedocs.io/en/latest/subsystems/events-system.html\n',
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
              queue_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of the queue that has been allocated for your client.\n\nWill be `null` only for unauthenticated access in realms that have\nenabled the [public access option](/help/public-access-option).\n',
                ),
              ),
              idle_queue_timeout_secs: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The effective idle queue timeout for the allocated queue,\nin seconds. This is the resolved value of the\n`idle_queue_timeout` request parameter, after applying\ndefaults and server-side limits.\n\nNot present for unauthenticated access in realms that have\nenabled the [public access option](/help/public-access-option).\n\n**Changes**: New in Zulip 12.0 (feature level 481).\n',
                ),
              ),
              last_event_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The initial value of `last_event_id` to pass to `GET /api/v1/events`.\n',
                ),
              ),
              zulip_feature_level: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The server's current [Zulip feature level](/api/changelog).\n\n**Changes**: As of Zulip 3.0 (feature level 3), this is always present\nin the endpoint's response. Previously, it was only present if\n`event_types` included `zulip_version`.\n\nNew in Zulip 3.0 (feature level 1).\n",
                ),
              ),
              zulip_version: v.pipe(
                v.string(),
                v.description(
                  "The server's version number. This is often a release version number,\nlike `2.1.7`. But for a server running a [version from Git][git-release],\nit will be a Git reference to the commit, like `5.0-dev-1650-gc3fd37755f`.\n\n**Changes**: As of Zulip 3.0 (feature level 3), this is always present\nin the endpoint's response. Previously, it was only present if\n`event_types` included `zulip_version`.\n\n[git-release]: https://zulip.readthedocs.io/en/latest/overview/release-lifecycle.html#git-versions\n",
                ),
              ),
              zulip_merge_base: v.pipe(
                v.string(),
                v.description(
                  'The `git merge-base` between `zulip_version` and official branches\nin the public\n[Zulip server and web app repository](https://github.com/zulip/zulip),\nin the same format as `zulip_version`. This will equal\n`zulip_version` if the server is not running a fork of the Zulip server.\n\nThis will be `""` if the server does not know its `merge-base`.\n\n**Changes**: New in Zulip 5.0 (feature level 88).\n',
                ),
              ),
              alert_words: v.pipe(
                v.array(v.string()),
                v.description(
                  'Present if `alert_words` is present in `fetch_event_types`.\n\nAn array of strings, each an [alert word](/help/dm-mention-alert-notifications#alert-words)\nthat the current user has configured.\n',
                ),
              ),
              custom_profile_fields: v.pipe(
                v.array(CustomProfileFieldSchema),
                v.description(
                  "Present if `custom_profile_fields` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary contains the\ndetails of a single custom profile field that is available to users\nin this Zulip organization. This must be combined with the custom profile\nfield values on individual user objects to display users' profiles.\n",
                ),
              ),
              custom_profile_field_types: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The ID of the custom profile field type.\n'),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('The name of the custom profile field type.\n'),
                        ),
                      }),
                    ),
                    v.description(
                      "`{FIELD_TYPE}`: Dictionary which contains the details\nof the field type with the field type as the name of the\nproperty itself. The current supported field types are as follows:\n\n- `SHORT_TEXT`\n- `PARAGRAPH`\n- `DATE` for date-based fields.\n- `DROPDOWN` for a list of options.\n- `URL` for links.\n- `EXTERNAL_ACCOUNT` for external accounts.\n- `USER` for selecting a user for the field.\n- `PRONOUNS` for a short text field with convenient typeahead for one's preferred pronouns.\n\n**Changes**: `PRONOUNS` type added in Zulip 6.0 (feature level 151).\n",
                    ),
                  ),
                ),
                v.description(
                  'Present if `custom_profile_fields` is present in `fetch_event_types`.\n\nAn array of objects; each object describes a type of custom profile field\nthat could be configured on this Zulip server. Each custom profile type\nhas an ID and the `type` property of a custom profile field is equal\nto one of these IDs.\n\nThis attribute is only useful for clients containing UI for changing\nthe set of configured custom profile fields in a Zulip organization.\n',
                ),
              ),
              realm_date_created: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe UNIX timestamp (UTC) for when the organization was\ncreated.\n\n**Changes**: New in Zulip 8.0 (feature level 203).\n',
                ),
              ),
              demo_organization_scheduled_deletion_date: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`,\nand the realm is a demo organization.\n\nThe UNIX timestamp (UTC) when the demo organization will be\nautomatically deleted. Clients should use this to display a\nprominent warning to the user that the organization will be\ndeleted at the indicated time.\n\n**Changes**: New in Zulip 5.0 (feature level 94).\n',
                ),
              ),
              drafts: v.pipe(
                v.array(DraftSchema),
                v.description(
                  'An array containing draft objects for the user. These drafts are being\nstored on the backend for the purpose of syncing across devices. This\narray will be empty if `enable_drafts_synchronization` is set to `false`.\n',
                ),
              ),
              onboarding_steps: v.pipe(
                v.array(OnboardingStepSchema),
                v.description(
                  'Present if `onboarding_steps` is present in `fetch_event_types`.\n\nAn array of dictionaries, where each dictionary contains details about\na single onboarding step that should be shown to the user.\n\nWe expect that only official Zulip clients will interact with this data.\n\n**Changes**: Before Zulip 8.0 (feature level 233), this array was named\n`hotspots`. Prior to this feature level, one-time notice onboarding\nsteps were not supported, and the `type` field in these objects did not\nexist as all onboarding steps were implicitly hotspots.\n',
                ),
              ),
              navigation_tour_video_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Present if `onboarding_steps` is present in `fetch_event_types`.\n\nURL of the navigation tour video to display to new users during\nonboarding. If `null`, the onboarding video experience is disabled.\n\n**Changes**: New in Zulip 10.0 (feature level 369).\n',
                ),
              ),
              max_message_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `message` is present in `fetch_event_types`.\n\nThe highest message ID among all messages the user has received as of the\nmoment of this request.\n\n**Deprecated**: This field may be removed in future versions as it no\nlonger has a clear purpose. Clients wishing to fetch the latest messages\nshould pass `"anchor": "latest"` to `GET /messages`.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              max_reminder_note_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The maximum allowed length for a reminder note, in Unicode code points.\n\n**Changes**: New in Zulip 11.0 (feature level 415).\n',
                ),
              ),
              max_stream_name_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a channel name, in Unicode code\npoints. Clients should use this property rather than hardcoding\nfield sizes.\n\n**Changes**: New in Zulip 4.0 (feature level 53). Previously,\nthis required `stream` in `fetch_event_types`, was called\n`stream_name_max_length`, and always had a value of 60.\n',
                ),
              ),
              max_stream_description_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a channel description, in Unicode\ncode points. Clients should use this property rather than hardcoding\nfield sizes.\n\n**Changes**: New in Zulip 4.0 (feature level 53). Previously,\nthis required `stream` in `fetch_event_types`, was called\n`stream_description_max_length`, and always had a value of 1024.\n',
                ),
              ),
              max_channel_folder_name_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a channel folder name, in Unicode\ncode points. Clients should use this property rather than hardcoding\nfield sizes.\n\n**Changes**: New in Zulip 11.0 (feature level 410). Clients should use\n60 as a fallback value on previous feature levels.\n',
                ),
              ),
              max_channel_folder_description_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a channel folder description, in\nUnicode code points. Clients should use this property rather than\nhardcoding field sizes.\n\n**Changes**: New in Zulip 11.0 (feature level 410). Clients should use\n1024 as a fallback value on previous feature levels.\n',
                ),
              ),
              max_topic_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a topic, in Unicode code points.\nClients should use this property rather than hardcoding field\nsizes.\n\n**Changes**: New in Zulip 4.0 (feature level 53). Previously,\nthis property always had a value of 60.\n',
                ),
              ),
              max_message_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a message, in Unicode code points.\nClients should use this property rather than hardcoding field\nsizes.\n\n**Changes**: New in Zulip 4.0 (feature level 53). Previously,\nthis property always had a value of 10000.\n',
                ),
              ),
              server_min_deactivated_realm_deletion_days: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe minimum permitted number of days before full data deletion\n(users, channels, messages, etc.) of a deactivated organization.\nIf `null`, then a deactivated organization's data can be\ndeleted immediately.\n\n**Changes**: New in Zulip 10.0 (feature level 332)\n",
                ),
              ),
              server_max_deactivated_realm_deletion_days: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe maximum permitted number of days before full data deletion\n(users, channels, messages, etc.) of a deactivated organization.\nIf `null`, then a deactivated organization's data can be\nretained indefinitely.\n\n**Changes**: New in Zulip 10.0 (feature level 332).\n",
                ),
              ),
              server_presence_ping_interval_seconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nFor clients implementing the [presence](/api/get-presence) system,\nthe time interval the client should use for sending presence requests\nto the server (and thus receive presence updates from the server).\n\nIt is important for presence implementations to use both this and\n`server_presence_offline_threshold_seconds` correctly, so that a Zulip\nserver can change these values to manage the trade-off between load and\nfreshness of presence data.\n\n**Changes**: New in Zulip 7.0 (feature level 164). Clients should use 60\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip mobile apps prior to this parameter being introduced.\n",
                ),
              ),
              server_presence_offline_threshold_seconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nHow old a presence timestamp for a given user can be before the user\nshould be displayed as offline by clients displaying Zulip presence\ndata. See the related `server_presence_ping_interval_seconds` for details.\n\n**Changes**: New in Zulip 7.0 (feature level 164). Clients should use 140\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip client apps prior to this parameter being introduced.\n",
                ),
              ),
              server_typing_started_expiry_period_milliseconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nFor clients implementing [typing notifications](/api/set-typing-status)\nprotocol, the time interval in milliseconds that the client should wait\nfor additional [typing start](/api/get-events#typing-start) events from\nthe server before removing an active typing indicator.\n\n**Changes**: New in Zulip 8.0 (feature level 204). Clients should use 15000\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip apps prior to this parameter being introduced.\n",
                ),
              ),
              server_typing_stopped_wait_period_milliseconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nFor clients implementing [typing notifications](/api/set-typing-status)\nprotocol, the time interval in milliseconds that the client should wait\nwhen a user stops interacting with the compose UI before sending a stop\nnotification to the server.\n\n**Changes**: New in Zulip 8.0 (feature level 204). Clients should use 5000\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip apps prior to this parameter being introduced.\n",
                ),
              ),
              server_typing_started_wait_period_milliseconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nFor clients implementing [typing notifications](/api/set-typing-status)\nprotocol, the time interval in milliseconds that the client should use\nto send regular start notifications to the server to indicate that the\nuser is still actively interacting with the compose UI.\n\n**Changes**: New in Zulip 8.0 (feature level 204). Clients should use 10000\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip apps prior to this parameter being introduced.\n",
                ),
              ),
              scheduled_messages: v.pipe(
                v.array(ScheduledMessageSchema),
                v.description(
                  'Present if `scheduled_messages` is present in `fetch_event_types`.\n\nAn array of all undelivered scheduled messages by the user.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n',
                ),
              ),
              reminders: v.pipe(
                v.array(ReminderSchema),
                v.description(
                  'Present if `reminders` is present in `fetch_event_types`.\n\nAn array of all undelivered reminders scheduled by the user.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
                ),
              ),
              muted_topics: v.pipe(
                v.array(v.array(v.union([v.string(), v.pipe(v.number(), v.integer())]))),
                v.description(
                  'Present if `muted_topics` is present in `fetch_event_types`.\n\nArray of tuples, where each tuple describes a muted topic.\nThe first element of the tuple is the channel name in which the topic\nhas to be muted, the second element is the topic name to be muted\nand the third element is an integer UNIX timestamp representing\nwhen the topic was muted.\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 134). Starting\nwith this version, `muted_topics` will only be present in the\nresponse if the `user_topic` object, which generalizes and replaces\nthis field, is not explicitly requested via `fetch_event_types`.\n\nBefore Zulip 3.0 (feature level 1), the `muted_topics`\narray objects were 2-item tuples and did not include the timestamp\ninformation for when the topic was muted.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              muted_users: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The ID of the muted user.\n'),
                        ),
                        timestamp: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'An integer UNIX timestamp representing when the user was muted.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('Object containing the user ID and timestamp of a muted user.\n'),
                  ),
                ),
                v.description(
                  'Present if `muted_users` is present in `fetch_event_types`.\n\nA list of dictionaries where each dictionary describes\na [muted user](/api/mute-user).\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n',
                ),
              ),
              presences: v.pipe(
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
                  'Present if `presence` is present in `fetch_event_types`.\n\nA dictionary where each entry describes the presence details of a\nuser in the Zulip organization.\n\nThe format of the entry (modern or legacy) depends on the value of\n[`slim_presence`](#parameter-slim_presence).\n\nUsers who have been offline for multiple weeks may not appear in this object.\n',
                ),
              ),
              presence_last_update_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `presence` is present in `fetch_event_types`.\n\nProvides the `last_update_id` value of the latest presence data fetched by\nthe server and included in the response in `presences`. This can be used\nas the value of the `presence_last_update_id` parameter when polling\nfor presence data at the [/users/me/presence](/api/update-presence) endpoint\nto tell the server to only fetch the relevant newer data in order to skip\nredundant already-known presence information.\n\n**Changes**: New in Zulip 9.0 (feature level 263).\n',
                ),
              ),
              server_timestamp: v.pipe(
                v.number(),
                v.description(
                  'Present if `presence` is present in `fetch_event_types`.\n\nThe time when the server fetched the\n`presences` data included in the response.\nMatches the similar field in presence\nresponses.\n\n**Changes**: New in Zulip 5.0 (feature level 70).\n',
                ),
              ),
              realm_domains: v.pipe(
                v.array(RealmDomainSchema),
                v.description(
                  'Present if `realm_domains` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes an allowed domain\nfor [user account email addresses](/help/restrict-account-creation).\n',
                ),
              ),
              realm_emoji: v.pipe(
                v.record(v.string(), RealmEmojiSchema),
                v.description(
                  'Present if `realm_emoji` is present in `fetch_event_types`.\n\nAn object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
                ),
              ),
              realm_linkifiers: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      pattern: v.pipe(
                        v.string(),
                        v.description(
                          'The [Python regular expression](https://docs.python.org/3/howto/regex.html)\npattern which represents the pattern that should be linkified on matching.\n',
                        ),
                      ),
                      url_template: v.pipe(
                        v.string(),
                        v.description(
                          'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant URL\ntemplate with which the pattern matching string should be linkified.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                        ),
                      ),
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The ID of the linkifier.\n'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Present if `realm_linkifiers` is present in `fetch_event_types`.\n\nAn ordered array of objects where each object describes a single\n[linkifier](/help/add-a-custom-linkifier).\n\nThe order of the array reflects the order that each\nlinkifier should be processed when linkifying messages\nand topics. By default, new linkifiers are ordered\nlast. This order can be modified with [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n\nClients will receive an empty array unless the event queue is\nregistered with the client capability `{"linkifier_url_template": true}`.\nSee [`client_capabilities`](/api/register-queue#parameter-client_capabilities)\nparameter for how this can be specified.\n\n**Changes**: Before Zulip 7.0 (feature level 176), the\n`linkifier_url_template` client capability was not required. The\nrequirement was added because linkifiers were updated to contain\na URL template instead of a URL format string, which was a not\nbackwards-compatible change.\n\nNew in Zulip 4.0 (feature level 54). Clients can access this data for\nservers on earlier feature levels via the legacy `realm_filters` property.\n',
                ),
              ),
              realm_filters: v.pipe(
                v.array(v.array(v.union([v.pipe(v.number(), v.integer()), v.string()]))),
                v.description(
                  'Legacy property for [linkifiers](/help/add-a-custom-linkifier).\nPresent if `realm_filters` is present in `fetch_event_types`.\n\nWhen present, this is always an empty array.\n\n**Changes**: Prior to Zulip 7.0 (feature level 176), this was\nan array of tuples, where each tuple described a linkifier. The first\nelement of the tuple was a string regex pattern which represented the\npattern to be linkified on matching, for example `"#(?P<id>[123])"`.\nThe second element was a URL format string that the pattern should be\nlinkified with. A URL format string for the above example would be\n`"https://realm.com/my_realm_filter/%(id)s"`. And the third element\nwas the ID of the realm filter.\n\n**Deprecated** in Zulip 4.0 (feature level 54), replaced by the\n`realm_linkifiers` key.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_playgrounds: v.pipe(
                v.array(RealmPlaygroundSchema),
                v.description(
                  'Present if `realm_playgrounds` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes a\n[code playground](/help/code-blocks#code-playgrounds) configured for this Zulip organization.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
                ),
              ),
              realm_user_groups: v.pipe(
                v.array(UserGroupSchema),
                v.description(
                  'Present if `realm_user_groups` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes a\n[user group](/help/user-groups) in the Zulip organization.\n\nDeactivated groups will only be included if `include_deactivated_groups`\nclient capability is set to `true`.\n\n**Changes**: Prior to Zulip 10.0 (feature level 294), deactivated\ngroups were included for all the clients.\n',
                ),
              ),
              realm_bots: v.pipe(
                v.array(BotSchema),
                v.description(
                  "Present if `realm_bot` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes a bot that the\ncurrent user can administer. If the current user is an organization\nadministrator, this will include all bots in the organization. Otherwise,\nit will only include bots owned by the user (either because the user created\nthe bot or an administrator transferred the bot's ownership to the user).\n\n**Changes**: Removed `avatar_url`, `bot_type`, `email`, `full_name`, `is_active`\nand `owner_id` fields from the dictionary in Zulip 12.0 (feature level 474).\nClients can get all these data from the corresponding user object.\n\nRemoved `api_key` field from the dictionary in Zulip 12.0 (feature level 474).\nClients now use [`GET /bots/{bot_id}/api_key`](/api/get-bot-api-key)\nto get api key for the bot.\n",
                ),
              ),
              realm_embedded_bots: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        name: v.pipe(v.string(), v.description('The name of the bot.\n')),
                        config: BotConfigurationSchema,
                      }),
                    ),
                    v.description(
                      'Object containing details of an embedded bot. Embedded bots are an experimental\nfeature not enabled in production yet.\n',
                    ),
                  ),
                ),
                v.description(
                  'Present if `realm_embedded_bots` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes an type of embedded\nbot that is available to be configured on this Zulip server.\n\nClients only need these data if they contain UI for creating or administering bots.\n',
                ),
              ),
              realm_incoming_webhook_bots: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        name: v.pipe(
                          v.string(),
                          v.description(
                            'A machine-readable unique name identifying the integration, all-lower-case without\nspaces.\n',
                          ),
                        ),
                        display_name: v.pipe(
                          v.string(),
                          v.description(
                            'A human-readable display name identifying the integration that this bot implements,\nintended to be used in menus for selecting which integration to create.\n\n**Changes**: New in Zulip 8.0 (feature level 207).\n',
                          ),
                        ),
                        all_event_types: v.pipe(
                          v.nullable(v.array(v.string())),
                          v.description(
                            "For incoming webhook integrations that support the Zulip server filtering incoming\nevents, the list of event types supported by it.\n\nA null value will be present if this incoming webhook integration doesn't support\nsuch filtering.\n\n**Changes**: New in Zulip 8.0 (feature level 207).\n",
                          ),
                        ),
                        config_options: WebhookConfigOptionSchema,
                        url_options: WebhookUrlOptionSchema,
                      }),
                    ),
                    v.description('Object containing details of the bot.\n'),
                  ),
                ),
                v.description(
                  'Present if `realm_incoming_webhook_bots` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes a type of incoming webhook\nintegration that is available to be configured on this Zulip server.\n\nClients only need these data if they contain UI for creating or administering bots.\n',
                ),
              ),
              recent_private_conversations: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        max_message_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The highest message ID of the conversation, intended to support sorting\nthe conversations by recency.\n',
                          ),
                        ),
                        user_ids: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(
                            'The list of users other than the current user in the direct message\nconversation. This will be an empty list for direct messages sent to\noneself.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      "Object describing a single recent direct conversation in the user's history.\n",
                    ),
                  ),
                ),
                v.description(
                  'Present if `recent_private_conversations` is present in `fetch_event_types`.\n\nAn array of dictionaries containing data on all direct message and group direct message\nconversations that the user has received (or sent) messages in, organized by\nconversation. This data set is designed to support UI elements such as the\n"Direct messages" widget in the web application showing recent direct message\nconversations that the user has participated in.\n\n"Recent" is defined as the server\'s discretion; the original implementation\ninterpreted that as "the 1000 most recent direct messages the user received".\n',
                ),
              ),
              navigation_views: v.pipe(
                v.array(NavigationViewSchema),
                v.description(
                  "Present if `navigation_views` is present in `fetch_event_types`.\nAn array of dictionaries containing data on all of the current user's\nnavigation views.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
                ),
              ),
              saved_snippets: v.pipe(
                v.array(SavedSnippetSchema),
                v.description(
                  "Present if `saved_snippets` is present in `fetch_event_types`.\n\nAn array of dictionaries containing data on all of the current user's\nsaved snippets.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n",
                ),
              ),
              subscriptions: v.pipe(
                v.array(SubscriptionSchema),
                v.description(
                  "Present if `subscription` is present in `fetch_event_types`.\n\nA array of dictionaries where each dictionary describes the properties\nof a channel the user is subscribed to (as well as that user's\npersonal per-channel settings).\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n",
                ),
              ),
              unsubscribed: v.pipe(
                v.array(SubscriptionSchema),
                v.description(
                  'Present if `subscription` is present in `fetch_event_types`.\n\nA array of dictionaries where each dictionary describes one of the\nchannels the user has unsubscribed from but was previously subscribed to\nalong with the subscription details.\n\nUnlike `never_subscribed`, the user might have messages in their personal\nmessage history that were sent to these channels.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349), if a user was\nin `can_administer_channel_group` of a channel that they had\nunsubscribed from, but not an organization administrator, the channel\nin question would not be part of this array.\n\nRemoved `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
                ),
              ),
              never_subscribed: v.pipe(
                v.array(
                  v.intersect([
                    BasicChannelBaseSchema,
                    v.partial(
                      v.strictObject({
                        stream_id: v.any(),
                        name: v.any(),
                        is_archived: v.any(),
                        description: v.any(),
                        date_created: v.any(),
                        creator_id: v.nullable(v.any()),
                        invite_only: v.any(),
                        rendered_description: v.any(),
                        is_web_public: v.any(),
                        stream_post_policy: v.any(),
                        message_retention_days: v.nullable(v.any()),
                        default_push_notifications: v.any(),
                        history_public_to_subscribers: v.any(),
                        topics_policy: v.any(),
                        first_message_id: v.nullable(v.any()),
                        folder_id: v.nullable(v.any()),
                        is_recently_active: v.any(),
                        is_announcement_only: v.any(),
                        can_add_subscribers_group: v.any(),
                        can_remove_subscribers_group: v.any(),
                        can_administer_channel_group: v.any(),
                        can_delete_any_message_group: v.any(),
                        can_delete_own_message_group: v.any(),
                        can_move_messages_out_of_channel_group: v.any(),
                        can_move_messages_within_channel_group: v.any(),
                        can_send_message_group: v.any(),
                        can_subscribe_group: v.any(),
                        can_resolve_topics_group: v.any(),
                        can_create_topic_group: v.any(),
                        subscriber_count: v.any(),
                        stream_weekly_traffic: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description(
                            'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, the channel was recently created and there is\ninsufficient data to estimate the average traffic.\n',
                          ),
                        ),
                        subscribers: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(
                            'A list of user IDs of users who are subscribed\nto the channel. Included only if `include_subscribers` is `true`.\n\nIf a user is not allowed to know the subscribers for\na channel, we will send an empty array. API authors\nshould use other data to determine whether users like\nguest users are forbidden to know the subscribers.\n',
                          ),
                        ),
                        partial_subscribers: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(
                            'If [`include_subscribers="partial"`](/api/get-subscriptions#parameter-include_subscribers)\nwas requested, the server may, at its discretion, send a\n`partial_subscribers` list rather than a `subscribers` list\nfor channels with a large number of subscribers.\n\nThe `partial_subscribers` list contains an arbitrary\nsubset of the channel\'s subscribers that is guaranteed\nto include all bot user subscribers as well as all\nusers who have been active in the last 14 days, but\notherwise can be chosen arbitrarily by the server.\n\nIf a user is not allowed to know the subscribers for\na channel, we will send an empty array. API authors\nshould use other data to determine whether users like\nguest users are forbidden to know the subscribers.\n\n**Changes**: New in Zulip 11.0 (feature level 412).\n',
                          ),
                        ),
                      }),
                    ),
                  ]),
                ),
                v.description(
                  'Present if `subscription` is present in `fetch_event_types`.\n\nA array of dictionaries where each dictionary describes one of the\nchannels that is visible to the user and the user has never been subscribed\nto.\n\nImportant for clients containing UI where one can browse channels to subscribe\nto.\n\n**Changes**: Before Zulip 10.0 (feature level 362), archived channels did\nnot appear in this list, even if the `archived_channels` [client\ncapability][client-capabilities] was declared by the client.\n\nPrior to Zulip 10.0 (feature level 349), if a user was\nin `can_administer_channel_group` of a channel that they never\nsubscribed to, but not an organization administrator, the channel\nin question would not be part of this array.\n',
                ),
              ),
              channel_folders: v.pipe(
                v.array(ChannelFolderSchema),
                v.description(
                  'Present if `channel_folders` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes one\nof the channel folders in the organization.\n\nOnly channel folders with one or more public web channels are\nvisible to spectators.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
                ),
              ),
              unread_msgs: v.pipe(
                v.partial(
                  v.strictObject({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The total number of unread messages to display. This includes one-on-one and group\ndirect messages, as well as channel messages that are not [muted](/help/mute-a-topic).\n\n**Changes**: Before Zulip 8.0 (feature level 213), the unmute and follow\ntopic features were not handled correctly in calculating this field.\n',
                      ),
                    ),
                    pms: v.pipe(
                      v.array(
                        v.partial(
                          v.strictObject({
                            other_user_id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                "The user ID of the other participant in this one-on-one direct\nmessage conversation. Will be the current user's ID for messages\nthat they sent in a one-on-one direct message conversation with\nthemself.\n\n**Changes**: New in Zulip 5.0 (feature level 119), replacing\nthe less clearly named `sender_id` field.\n",
                              ),
                            ),
                            sender_id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Old name for the `other_user_id` field. Clients should access\nthis field in Zulip server versions that do not yet support\n`other_user_id`.\n\n**Changes**: Deprecated in Zulip 5.0 (feature level 119).\nWe expect to provide a next version of the full `unread_msgs`\nAPI before removing this legacy name.\n',
                              ),
                              v.metadata({ deprecated: true }),
                            ),
                            unread_message_ids: v.pipe(
                              v.array(v.pipe(v.number(), v.integer())),
                              v.description(
                                'The message IDs of the recent unread direct messages sent\nby either user in this one-on-one direct message conversation,\nsorted in ascending order.\n',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'An array of objects where each object contains details of unread\none-on-one direct messages with a specific user.\n\nNote that it is possible for a message that the current user sent\nto the specified user to be marked as unread and thus appear here.\n',
                      ),
                    ),
                    streams: v.pipe(
                      v.array(
                        v.partial(
                          v.strictObject({
                            topic: v.pipe(
                              v.string(),
                              v.description(
                                'The topic under which the messages were sent.\n\nNote that the empty string topic may have been rewritten by the server\nto the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response depending on the value\nof the `empty_topic_name` [client capability][client-capabilities].\n\n**Changes**: The `empty_topic_name` client capability is new in\nZulip 10.0 (feature level 334).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                              ),
                            ),
                            stream_id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The ID of the channel to which the messages were sent.\n',
                              ),
                            ),
                            unread_message_ids: v.pipe(
                              v.array(v.pipe(v.number(), v.integer())),
                              v.description(
                                'The message IDs of the recent unread messages sent in this channel,\nsorted in ascending order.\n',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'An array of dictionaries where each dictionary contains details of all\nunread messages of a single subscribed channel. This includes muted channels\nand muted topics, even though those messages are excluded from `count`.\n\n**Changes**: Prior to Zulip 5.0 (feature level 90), these objects\nincluded a `sender_ids` property, which listed the set of IDs of\nusers who had sent the unread messages.\n',
                      ),
                    ),
                    huddles: v.pipe(
                      v.array(
                        v.partial(
                          v.strictObject({
                            user_ids_string: v.pipe(
                              v.string(),
                              v.description(
                                'A string containing the IDs of all users in the group\ndirect message conversation, including the current user,\nseparated by commas and sorted numerically; for example:\n`"1,2,3"`.\n',
                              ),
                            ),
                            unread_message_ids: v.pipe(
                              v.array(v.pipe(v.number(), v.integer())),
                              v.description(
                                'The message IDs of the recent unread messages which have been sent in\nthis group direct message conversation, sorted in ascending order.\n',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'An array of objects where each object contains details of unread\ngroup direct messages with a specific group of users.\n',
                      ),
                    ),
                    mentions: v.pipe(
                      v.array(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Array containing the IDs of all unread messages in which the user was\nmentioned directly, and unread [non-muted](/help/mute-a-topic) messages\nin which the user was mentioned through a wildcard.\n\n**Changes**: Before Zulip 8.0 (feature level 213), the unmute and follow\ntopic features were not handled correctly in calculating this field.\n',
                      ),
                    ),
                    old_unreads_missing: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether this data set was truncated because the user has too many\nunread messages. When truncation occurs, only the most recent\n`MAX_UNREAD_MESSAGES` (currently 50000) messages will be considered\nwhen forming this response. When `true`, we recommend that clients\ndisplay a warning, as they are likely to produce erroneous results\nuntil reloaded with the user having fewer than `MAX_UNREAD_MESSAGES`\nunread messages.\n\n**Changes**: New in Zulip 4.0 (feature level 44).\n',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Present if `message` and `update_message_flags` are both present in\n`event_types`.\n\nA set of data structures describing the conversations containing\nthe 50000 most recent unread messages the user has received. This will usually\ncontain every unread message the user has received, but clients should support\nusers with even more unread messages (and not hardcode the number 50000).\n',
                ),
              ),
              starred_messages: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Present if `starred_messages` is present in `fetch_event_types`.\n\nArray containing the IDs of all messages which have been\n[starred](/help/star-a-message) by the user.\n',
                ),
              ),
              streams: v.pipe(
                v.array(BasicChannelSchema),
                v.description(
                  'Present if `stream` is present in `fetch_event_types`.\n\nArray of dictionaries where each dictionary contains details about\na single channel in the organization that is visible to the user.\n\nFor organization administrators, this will include all private channels\nin the organization.\n\n**Changes**: Before Zulip 11.0 (feature level 378), archived channels\ndid not appear in this list, even if the `archived_channels` [client\ncapability][client-capabilities] was declared by the client.\n\nAs of Zulip 8.0 (feature level 205), this will include all web-public\nchannels in the organization as well.\n',
                ),
              ),
              realm_default_streams: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Present if `default_streams` is present in `fetch_event_types`.\n\nAn array of IDs of all the [default channels](/help/set-default-streams-for-new-users)\nin the organization.\n\n**Changes**: Before Zulip 10.0 (feature level 330), we sent\narray of dictionaries where each dictionary contained details\nabout a single default stream for the Zulip organization.\n',
                ),
              ),
              realm_default_stream_groups: v.pipe(
                v.array(DefaultChannelGroupSchema),
                v.description(
                  'Present if `default_stream_groups` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary contains details\nabout a single default channel group configured for this\nZulip organization.\n\nDefault channel groups are an experimental feature.\n',
                ),
              ),
              stop_words: v.pipe(
                v.array(v.string()),
                v.description(
                  "Present if `stop_words` is present in `fetch_event_types`.\n\nAn array containing the stop words used by the Zulip server's\nfull-text search implementation. Useful for showing helpful\nerror messages when a search returns limited results because\na stop word in the query was ignored.\n",
                ),
              ),
              user_status: v.pipe(
                v.record(
                  v.string(),
                  v.intersect([
                    v.pipe(
                      v.any(),
                      v.description(
                        '`{user_id}`: Object containing the status details of a user\nwith the key of the object being the ID of the user.\n',
                      ),
                    ),
                    UserStatusSchema,
                  ]),
                ),
                v.description(
                  'Present if `user_status` is present in `fetch_event_types`.\n\nA dictionary which contains the [status](/help/status-and-availability)\nof all users in the Zulip organization who have set a status.\n\n**Changes**: The emoji parameters are new in Zulip 5.0 (feature level 86).\nPreviously, Zulip did not support emoji associated with statuses.\n',
                ),
              ),
              user_settings: v.pipe(
                v.partial(
                  v.strictObject({
                    twenty_four_hour_time: v.pipe(
                      v.nullable(v.boolean()),
                      v.description(
                        "Whether time should be [displayed in 24-hour notation](/help/change-the-time-format).\n\nA `null` value indicates that the client should use the default time\nformat for the user's locale.\n\n**Changes**: Prior to Zulip 11.0 (feature level 408), `null`\nwas not a valid value for this setting. Note that it was not possible\nto actually set the time format to `null` at this feature level.\n",
                      ),
                    ),
                    web_mark_read_on_scroll_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Whether or not to mark messages as read when the user scrolls through their\nfeed.\n\n- 1 - Always\n- 2 - Only in conversation views\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 175). Previously, there was no\nway for the user to configure this behavior on the web, and the Zulip web and\ndesktop apps behaved like the "Always" setting when marking messages as read.\n',
                      ),
                    ),
                    web_channel_default_view: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Web/desktop app setting controlling the default navigation\nbehavior when clicking on a channel link.\n\n- 1 - Top topic in the channel\n- 2 - Channel feed\n- 3 - List of topics\n- 4 - Top unread topic in channel\n\n**Changes**: The "Top unread topic in channel" is new in Zulip 11.0\n(feature level 401).\n\nThe "List of topics" option is new in Zulip 11.0 (feature level 383).\n\nNew in Zulip 9.0 (feature level 269). Previously, this\nwas not configurable, and every user had the "Channel feed" behavior.\n',
                      ),
                    ),
                    starred_message_counts: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether clients should display the [number of starred\nmessages](/help/star-a-message#display-the-number-of-starred-messages).\n',
                      ),
                    ),
                    receives_typing_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user is configured to receive typing notifications from\nother users. The server will only deliver typing notifications events\nto users who for whom this is enabled.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were\nonly options to disable sending typing notifications.\n',
                      ),
                    ),
                    web_suggest_update_timezone: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user should be shown an alert, offering to update their\n[profile time zone](/help/change-your-timezone), when the time displayed\nfor the profile time zone differs from the current time displayed by the\ntime zone configured on their device.\n\n**Changes**: New in Zulip 10.0 (feature level 329).\n',
                      ),
                    ),
                    fluid_layout_width: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether to use the [maximum available screen width](/help/enable-full-width-display)\nfor the web app's center panel (message feed, recent conversations) on wide screens.\n",
                      ),
                    ),
                    high_contrast_mode: v.pipe(
                      v.boolean(),
                      v.description(
                        "This setting is reserved for use to control variations in Zulip's design\nto help visually impaired users.\n",
                      ),
                    ),
                    web_font_size_px: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'User-configured primary `font-size` for the web application, in pixels.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, font size was\nonly adjustable via browser zoom. Note that this setting was not fully\nimplemented at this feature level.\n',
                      ),
                      v.metadata({ examples: [14] }),
                    ),
                    web_line_height_percent: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'User-configured primary `line-height` for the web application, in percent, so a\nvalue of 120 represents a `line-height` of 1.2.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, line height was\nnot user-configurable. Note that this setting was not fully implemented at this\nfeature level.\n',
                      ),
                      v.metadata({ examples: [122] }),
                    ),
                    color_scheme: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Controls which [color theme](/help/dark-theme) to use.\n\n- 1 - Automatic\n- 2 - Dark theme\n- 3 - Light theme\n\nAutomatic detection is implementing using the standard `prefers-color-scheme`\nmedia query.\n',
                      ),
                    ),
                    translate_emoticons: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether to [translate emoticons to emoji](/help/configure-emoticon-translations)\nin messages the user sends.\n',
                      ),
                    ),
                    display_emoji_reaction_users: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether to display the names of reacting users on a message.\n\nWhen enabled, clients should display the names of reacting\nusers, rather than a count, for messages with few total\nreactions. The ideal cutoff may depend on the space\navailable for displaying reactions; the official web\napplication displays names when 3 or fewer total reactions\nare present with this setting enabled.\n\n**Changes**: New in Zulip 6.0 (feature level 125).\n',
                      ),
                    ),
                    default_language: v.pipe(
                      v.string(),
                      v.description(
                        'What [default language](/help/change-your-language) to use for the account.\n\nThis controls both the Zulip UI as well as email notifications sent to the user.\n\nThe value needs to be a standard language code that the Zulip server has\ntranslation data for; for example, `"en"` for English or `"de"` for German.\n',
                      ),
                    ),
                    web_home_view: v.pipe(
                      v.string(),
                      v.description(
                        'The [home view](/help/configure-home-view) used when opening a new\nZulip web app window or hitting the `Esc` keyboard shortcut repeatedly.\n\n- "recent" - Recent conversations view\n- "inbox" - Inbox view\n- "all_messages" - Combined feed view\n\n**Changes**: Before Zulip 12.0 (feature level 454), the Recent\nview had `"recent_topics"` as its string encoding.\n\nNew in Zulip 8.0 (feature level 219). Previously, this was\ncalled `default_view`, which was new in Zulip 4.0 (feature level 42).\n',
                      ),
                    ),
                    web_escape_navigates_to_home_view: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the escape key navigates to the\n[configured home view](/help/configure-home-view).\n\n**Changes**: New in Zulip 8.0 (feature level 219). Previously, this\nwas called `escape_navigates_to_default_view`, which was new in Zulip\n5.0 (feature level 107).\n',
                      ),
                    ),
                    left_side_userlist: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the users list on left sidebar in narrow windows.\n\nThis feature is not heavily used and is likely to be reworked.\n',
                      ),
                    ),
                    emojiset: v.pipe(
                      v.string(),
                      v.description(
                        'The user\'s configured [emoji set](/help/emoji-and-emoticons#use-emoticons),\nused to display emoji to the user everywhere they appear in the UI.\n\n- "google" - Google modern\n- "twitter" - Twitter\n- "text" - Plain text\n',
                      ),
                    ),
                    demote_inactive_streams: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Whether to [hide inactive channels](/help/manage-inactive-channels) in the left sidebar.\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n',
                      ),
                    ),
                    user_list_style: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The style selected by the user for the right sidebar user list.\n\n- 1 - Compact\n- 2 - With status\n- 3 - With avatar and status\n\n**Changes**: New in Zulip 6.0 (feature level 141).\n',
                      ),
                    ),
                    web_animate_image_previews: v.pipe(
                      v.string(),
                      v.description(
                        'Controls how animated images should be played in the message feed in the web/desktop application.\n\n- "always" - Always play the animated images in the message feed.\n- "on_hover" - Play the animated images on hover over them in the message feed.\n- "never" - Never play animated images in the message feed.\n\n**Changes**: New in Zulip 9.0 (feature level 275).\n',
                      ),
                    ),
                    web_stream_unreads_count_display_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Configuration for which channels should be displayed with a numeric unread count in the left sidebar.\nChannels that do not have an unread count will have a simple dot indicator for whether there are any\nunread messages.\n\n- 1 - All channels\n- 2 - Unmuted channels and topics\n- 3 - No channels\n\n**Changes**: New in Zulip 8.0 (feature level 210).\n',
                      ),
                    ),
                    hide_ai_features: v.pipe(
                      v.boolean(),
                      v.description(
                        'Controls whether user wants AI features like topic summarization to\nbe hidden in all Zulip clients.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                      ),
                    ),
                    web_inbox_show_channel_folders: v.pipe(
                      v.boolean(),
                      v.description(
                        "Determines whether [channel folders](/help/channel-folders)\nare used to organize how conversations with unread messages\nare displayed in the web/desktop application's Inbox view.\n\n**Changes**: New in Zulip 12.0 (feature level 431).\n",
                      ),
                    ),
                    web_left_sidebar_topics_order: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Whether the web/desktop application's left sidebar lists a\nchannel's resolved topics after its unresolved ones.\nSubscriptions can override this per channel with the\nsubscription property of the same name.\n\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
                      ),
                    ),
                    web_left_sidebar_show_channel_folders: v.pipe(
                      v.boolean(),
                      v.description(
                        "Determines whether [channel folders](/help/channel-folders)\nare used to organize how channels are displayed in the\nweb/desktop application's left sidebar.\n\n**Changes**: New in Zulip 11.0 (feature level 411).\n",
                      ),
                    ),
                    web_left_sidebar_unreads_count_summary: v.pipe(
                      v.boolean(),
                      v.description(
                        "Determines whether the web/desktop application's left sidebar displays\nthe unread message count summary.\n\n**Changes**: New in Zulip 11.0 (feature level 398).\n",
                      ),
                    ),
                    timezone: v.pipe(
                      v.string(),
                      v.description(
                        "The IANA identifier of the user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n",
                      ),
                    ),
                    enter_sends: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user setting for [sending on pressing Enter](/help/configure-send-message-keys)\nin the compose box is enabled.\n',
                      ),
                    ),
                    enable_drafts_synchronization: v.pipe(
                      v.boolean(),
                      v.description(
                        'A boolean parameter to control whether synchronizing drafts is enabled for\nthe user. When synchronization is disabled, all drafts stored in the server\nwill be automatically deleted from the server.\n\nThis does not do anything (like sending events) to delete local copies of\ndrafts stored in clients.\n',
                      ),
                    ),
                    enable_stream_desktop_notifications: v.pipe(
                      v.boolean(),
                      v.description('Enable visual desktop notifications for channel messages.\n'),
                    ),
                    enable_stream_email_notifications: v.pipe(
                      v.boolean(),
                      v.description('Enable email notifications for channel messages.\n'),
                    ),
                    enable_stream_push_notifications: v.pipe(
                      v.boolean(),
                      v.description('Enable mobile notifications for channel messages.\n'),
                    ),
                    enable_stream_audible_notifications: v.pipe(
                      v.boolean(),
                      v.description('Enable audible desktop notifications for channel messages.\n'),
                    ),
                    notification_sound: v.pipe(
                      v.string(),
                      v.description('Notification sound name.\n'),
                    ),
                    enable_desktop_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable visual desktop notifications for direct messages and @-mentions.\n',
                      ),
                    ),
                    enable_sounds: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable audible desktop notifications for direct messages and\n@-mentions.\n',
                      ),
                    ),
                    enable_followed_topic_desktop_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable visual desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    enable_followed_topic_email_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable email notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    enable_followed_topic_push_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable push notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    enable_followed_topic_audible_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable audible desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    email_notifications_batching_period_seconds: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The duration (in seconds) for which the server should wait to batch\nemail notifications before sending them.\n',
                      ),
                    ),
                    enable_offline_email_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable email notifications for direct messages and @-mentions received\nwhen the user is offline.\n',
                      ),
                    ),
                    enable_offline_push_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable mobile notification for direct messages and @-mentions received\nwhen the user is offline.\n',
                      ),
                    ),
                    enable_online_push_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable mobile notification for direct messages and @-mentions received\nwhen the user is online.\n',
                      ),
                    ),
                    enable_digest_emails: v.pipe(
                      v.boolean(),
                      v.description('Enable digest emails when the user is away.\n'),
                    ),
                    enable_marketing_emails: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable marketing emails. Has no function outside Zulip Cloud.\n',
                      ),
                    ),
                    enable_login_emails: v.pipe(
                      v.boolean(),
                      v.description('Enable email notifications for new logins to account.\n'),
                    ),
                    message_content_in_email_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        "Include the message's content in email notifications for new messages.\n",
                      ),
                    ),
                    pm_content_in_desktop_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Include content of direct messages in desktop notifications.\n',
                      ),
                    ),
                    wildcard_mentions_notify: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether wildcard mentions (E.g. @**all**) should send notifications\nlike a personal mention.\n',
                      ),
                    ),
                    enable_followed_topic_wildcard_mentions_notify: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether wildcard mentions (e.g., @**all**) in messages sent to followed topics\nshould send notifications like a personal mention.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    desktop_icon_count_display: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Unread count badge (appears in desktop sidebar and browser tab)\n\n- 1 - All unread messages\n- 2 - DMs, mentions, and followed topics\n- 3 - DMs and mentions\n- 4 - None\n\n**Changes**: In Zulip 8.0 (feature level 227), added `DMs, mentions,\nand followed topics` option, renumbering the options to insert it in\norder.\n',
                      ),
                    ),
                    realm_name_in_email_notifications_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Whether to [include organization name in subject of message notification\nemails](/help/email-notifications#include-organization-name-in-subject-line).\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 168), replacing the\nprevious `realm_name_in_notifications` boolean;\n`true` corresponded to `Always`, and `false` to `Never`.\n',
                      ),
                    ),
                    automatically_follow_topics_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Which [topics to follow automatically](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
                      ),
                    ),
                    automatically_unmute_topics_in_muted_streams_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Which [topics to unmute automatically in muted channels](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
                      ),
                    ),
                    automatically_follow_topics_where_mentioned: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the server will automatically mark the user as following\ntopics where the user is mentioned.\n\n**Changes**: New in Zulip 8.0 (feature level 235).\n',
                      ),
                    ),
                    resolved_topic_notice_auto_read_policy: v.pipe(
                      v.string(),
                      v.description(
                        'Controls whether the resolved-topic notices are marked as read.\n\n- "always" - Always mark resolved-topic notices as read.\n- "except_followed" - Mark resolved-topic notices as read in topics not followed by the user.\n- "never" - Never mark resolved-topic notices as read.\n\n**Changes**: New in Zulip 11.0 (feature level 385).\n',
                      ),
                    ),
                    presence_enabled: v.pipe(
                      v.boolean(),
                      v.description('Display the presence status to other users when online.\n'),
                    ),
                    available_notification_sounds: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Array containing the names of the notification sound options\nsupported by this Zulip server. Only relevant to support UI\nfor configuring notification sounds.\n',
                      ),
                    ),
                    emojiset_choices: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.strictObject({
                              key: v.pipe(
                                v.string(),
                                v.description(
                                  'The key or the name of the emoji set which will be the value\nof `emojiset` if this emoji set is chosen.\n',
                                ),
                              ),
                              text: v.pipe(
                                v.string(),
                                v.description('The text describing the emoji set.\n'),
                              ),
                            }),
                          ),
                          v.description('Object describing a emoji set.\n'),
                        ),
                      ),
                      v.description(
                        'Array of dictionaries where each dictionary describes an emoji set\nsupported by this version of the Zulip server.\n\nOnly relevant to clients with configuration UI for choosing an emoji set;\nthe currently selected emoji set is available in the `emojiset` key.\n\nSee [PATCH /settings](/api/update-settings) for details on\nthe meaning of this setting.\n',
                      ),
                    ),
                    send_private_typing_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user has chosen to send [typing\nnotifications](/help/typing-notifications)\nwhen composing direct messages. The client should send typing\nnotifications for direct messages if and only if this setting is enabled.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
                      ),
                    ),
                    send_stream_typing_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user has chosen to send [typing\nnotifications](/help/typing-notifications)\nwhen composing channel messages. The client should send typing\nnotifications for channel messages if and only if this setting is enabled.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
                      ),
                    ),
                    send_read_receipts: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether other users are allowed to see whether you've\nread messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n",
                      ),
                    ),
                    allow_private_data_export: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether organization administrators are allowed to\nexport your private data.\n\n**Changes**: New in Zulip 10.0 (feature level 293).\n',
                      ),
                    ),
                    email_address_visibility: EmailAddressVisibilitySchema,
                    web_navigate_to_sent_message: v.pipe(
                      v.boolean(),
                      v.description(
                        "Web/desktop app setting for whether the user's view should\nautomatically go to the conversation where they sent a message.\n\n**Changes**: New in Zulip 9.0 (feature level 268). Previously,\nthis behavior was not configurable.\n",
                      ),
                    ),
                    web_right_click_opens_message_actions_menu: v.pipe(
                      v.boolean(),
                      v.description(
                        "Web/desktop app setting for whether right-clicking on a message\nopens the message actions menu instead of the browser's context menu.\n\n**Changes**: New in Zulip 14.0 (feature level 526).\n",
                      ),
                    ),
                  }),
                ),
                v.description(
                  "Present if `user_settings` is present in `fetch_event_types`.\n\nA dictionary containing the user's personal settings.\n\n**Changes**: In Zulip 12.0 (feature level 439), removed deprecated,\nduplicate copies of many of these user settings from the top-level object.\nPreviously, clients that did not include the `user_settings_object`\n[client capability][client-capabilities] and included `update_display_settings`\nor `update_global_notifications` in `fetch_event_types` would receive those\nuser settings that predated feature level 89 in the top-level response.\n\nIn Zulip 10.0 (feature level 364), removed the `dense_mode` setting as we\nnow have `web_font_size_px` and `web_line_height_percent` settings for\nmore control.\n\nNew in Zulip 5.0 (feature level 89). Previously, user settings appeared\nin the top-level object; see the `user_settings_object`\n[client capability][client-capabilities] for backwards-compatibility.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                ),
              ),
              user_topics: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        stream_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The ID of the channel to which the topic belongs.\n'),
                        ),
                        topic_name: v.pipe(
                          v.string(),
                          v.description(
                            'The name of the topic.\n\nNote that the empty string topic may have been rewritten by the server to\nthe value of `realm_empty_topic_display_name` found in the [`POST /register`](/api/register-queue)\nresponse depending on the value of the `empty_topic_name` [client capability][client-capabilities].\n\n**Changes**: The `empty_topic_name` client capability is new in\nZulip 10.0 (feature level 334).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                          ),
                        ),
                        last_updated: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'An integer UNIX timestamp representing when the user-topic\nrelationship was changed.\n',
                          ),
                        ),
                        visibility_policy: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            "An integer indicating the user's visibility configuration for\nthe topic.\n\n- 1 = Muted. Used to record [muted topics](/help/mute-a-topic).\n- 2 = Unmuted. Used to record [unmuted topics](/help/mute-a-topic).\n- 3 = Followed. Used to record [followed topics](/help/follow-a-topic).\n\n**Changes**: In Zulip 7.0 (feature level 219), added followed as\na visibility policy option.\n\nIn Zulip 7.0 (feature level 170), added unmuted as a visibility\npolicy option.\n",
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      "Object describing the user's configuration for a given topic.\n",
                    ),
                  ),
                ),
                v.description(
                  'Present if `user_topic` is present in `fetch_event_types`.\n\n**Changes**: New in Zulip 6.0 (feature level 134), deprecating and\nreplacing the previous `muted_topics` structure.\n',
                ),
              ),
              has_zoom_token: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `video_calls` is present in `fetch_event_types`.\n\nA boolean which signifies whether the user has a Zoom token and has thus\ncompleted OAuth flow for the [Zoom integration](/help/configure-call-provider).\nClients need to know whether initiating Zoom OAuth is required before\ncreating a Zoom call.\n',
                ),
              ),
              has_webex_token: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `video_calls` is present in `fetch_event_types`.\n\nA boolean that denotes whether the user has completed the OAuth flow for\nthe [Webex integration](/help/configure-call-provider). Clients need to\nknow whether initiating Webex OAuth flow is required before creating a\nWebex call.\n\n**Changes**: New in Zulip 12.0 (feature level 493).\n',
                ),
              ),
              has_google_meet_token: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `video_calls` is present in `fetch_event_types`.\n\nA boolean that denotes whether the user has completed the OAuth flow for\nthe [Google Meet integration](/help/configure-call-provider). Clients need\nto know whether initiating Google Meet OAuth flow is required before\ncreating a Google Meet call.\n\n**Changes**: New in Zulip 13.0 (feature level 514).\n',
                ),
              ),
              giphy_api_key: v.pipe(
                v.string(),
                v.description(
                  "Present if `giphy` is present in `fetch_event_types`.\n\nGIPHY's client-side SDKs needs this API key to use the GIPHY API.\nGIPHY API keys are not secret (their main purpose appears to be\nallowing GIPHY to block a problematic app). Please don't use our API\nkey for an app unrelated to Zulip.\n\nDevelopers of clients should also read the\n[GIPHY API TOS](https://support.giphy.com/hc/en-us/articles/360028134111-GIPHY-API-Terms-of-Service-)\nbefore using this API key.\n\n**Changes**: Added in Zulip 4.0 (feature level 47).\n",
                ),
              ),
              tenor_api_key: v.pipe(
                v.string(),
                v.description(
                  "Present if `tenor` is present in `fetch_event_types`.\n\nTenor API keys are meant to be sent to the clients, see the\nexamples in the [Tenor Endpoints documentation](https://developers.google.com/tenor/guides/endpoints).\nPlease don't use our API key for an app unrelated to Zulip.\n\nDevelopers of clients are recommended to use their Zulip client string,\nlike `ZulipFlutter`, as the `client` in the Tenor API to differentiate\nacross clients as per the [Tenor Endpoints documentation](https://developers.google.com/tenor/guides/endpoints).\n\nDevelopers of clients should also read the\n[Tenor API TOS](https://developers.google.com/tenor/guides/api-terms).\n\n**Changes**: New in Zulip 12.0 (feature level 442).\n",
                ),
              ),
              klipy_api_key: v.pipe(
                v.string(),
                v.description(
                  "Present if `klipy` is present in `fetch_event_types`.\n\nKLIPY API keys are meant to be sent to the clients, see the\nbest practices in the [Migrate from Tenor documentation](https://docs.klipy.com/migrate-from-tenor/search#Best-practices).\nPlease don't use our API key for an app unrelated to Zulip.\n\n**Changes**: New in Zulip 12.0 (feature level 486).\n",
                ),
              ),
              devices: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        push_key_id: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description(
                            'ID to reference the encryption key used to encrypt\npush notifications sent to the device.\n',
                          ),
                        ),
                        push_token_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'ID to reference the token provided by FCM/APNs to the device,\nwhich is registered to the push bouncer service.\n',
                          ),
                        ),
                        pending_push_token_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'ID to reference the token provided by FCM/APNs to the device,\nwhose registration is in progress to the push bouncer service.\n',
                          ),
                        ),
                        push_token_last_updated_timestamp: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description(
                            'The UNIX timestamp for the last time when `pending_push_token_id`\nwas set to a new non-null value, in UTC seconds.\n',
                          ),
                        ),
                        push_registration_error_code: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'If the push registration failed, a [Zulip API error\ncode](/api/rest-error-handling) indicating the type of\nfailure that occurred.\n\nThe following error codes have recommended client behavior:\n\n- `"INVALID_BOUNCER_PUBLIC_KEY"` - Inform the user to update app.\n- `"REQUEST_EXPIRED` - Retry with a fresh payload.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      '`{device_id}`: Dictionary containing the details of\na device with the device ID as the key.\n',
                    ),
                  ),
                ),
                v.description(
                  "Present if `device` is present in `fetch_event_types`.\n\nDictionary where each entry describes the user's logged-in devices,\nregistered using [`POST /register_client_device`](/api/register-client-device).\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                ),
              ),
              receives_typing_notifications: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the user is configured to receive typing notifications from other\nusers. The server will only deliver typing notifications events to users who\nfor whom this is enabled.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were\nonly options to disable sending typing notifications.\n',
                ),
              ),
              realm_message_edit_history_visibility_policy: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhat typesof message edit history are accessible to users via\n[message edit history](/help/view-a-messages-edit-history).\n\n- "all" = All edit history is visible.\n- "moves" = Only moves are visible.\n- "none" = No edit history is visible.\n\n**Changes**: New in Zulip 10.0 (feature level 358), replacing the previous\n`allow_edit_history` boolean setting; `true` corresponds to `all`,\nand `false` to `none`.\n',
                ),
              ),
              realm_allow_edit_history: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether this organization is configured to allow users to access\n[message edit history](/help/view-a-messages-edit-history).\n\nThe value of `realm_allow_edit_history` is set as `false` if the\n`realm_message_edit_history_visibility_policy` is configured as "None"\nand `true` if it is configured as "Moves only" or "All".\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 358) and will be\nremoved in the future, as it is an inaccurate version\n`realm_message_edit_history_visibility_policy`, which replaces this field.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_can_add_custom_emoji_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add custom emoji in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 307). Previously, this\npermission was controlled by the enum `add_custom_emoji_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n\nBefore Zulip 5.0 (feature level 85), the `realm_add_emoji_by_admins_only`\nboolean setting controlled this permission; `true` corresponded to `Admins`,\nand `false` to `Everyone`.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_add_subscribers_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add subscribers to channels in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 341). Previously, this\npermission was controlled by the enum `invite_to_stream_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_delete_any_message_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete any message in the organization.\n\nNote that a user must also be able to access the content of a message\nin order to delete it. See [channel permissions](/help/channel-permissions)\nfor information about content access for channel messages. For direct\nmessages, the user must have received or sent the direct message to\nhave content access.\n\n**Changes**: New in Zulip 10.0 (feature level 281). Previously, this\npermission was limited to administrators only and was uneditable.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_delete_own_message_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete messages that they have sent in the\norganization.\n\n**Changes**: New in Zulip 10.0 (feature level 291). Previously, this\npermission was controlled by the enum `delete_own_message_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone.\n\nBefore Zulip 5.0 (feature level 101), the `allow_message_deleting` boolean\nsetting controlled this permission; `true` corresponded to `Everyone`, and\n`false` to `Admins`.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_set_delete_message_policy_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `can_delete_any_message_group`\nand `can_delete_own_message_group` permission settings. Note that the user\nmust be a member of both this group and the `can_administer_channel_group`\nof the channel whose message delete settings they want to change.\n\nOrganization administrators can always change these settings of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407).\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_set_topics_policy_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `topics_policy` setting. Note that\nthe user must be a member of both this group and the `can_administer_channel_group`\nof the channel whose `topics_policy` they want to change.\n\nOrganization administrators can always change the `topics_policy` setting of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 392).\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_invite_users_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to send email invitations for inviting other users\nto the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 321). Previously, this\npermission was controlled by the enum `invite_to_realm_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nBefore Zulip 4.0 (feature level 50), the `invite_by_admins_only` boolean\nsetting controlled this permission; `true` corresponded to `Admins`, and\n`false` to `Members`.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_mention_many_users_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to use wildcard mentions in large channels.\n\nAll users will receive a warning/reminder when using mentions in large\nchannels, even when permitted to do so.\n\n**Changes**: New in Zulip 10.0 (feature level 352). Previously, this\npermission was controlled by the enum `wildcard_mention_policy`.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_move_messages_between_channels_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one channel to another\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 310). Previously, this\npermission was controlled by the enum `move_messages_between_streams_policy`.\nValues were 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`move_messages_between_streams_policy` enum.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_move_messages_between_topics_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one topic to another\nwithin a channel in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 316). Previously, this\npermission was controlled by the enum `edit_topic_policy`. Values were\n1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`edit_topic_policy` enum.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_can_create_groups: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create user\ngroups in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 299). Previously\n`realm_user_group_edit_policy` field used to control the\npermission to create user groups.\n',
                  ),
                ),
              ]),
              realm_can_create_bots_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create all types of bot users\nin the organization. See also `can_create_write_only_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                  ),
                ),
              ]),
              realm_can_create_write_only_bots_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create bot users that\ncan only send messages in the organization, i.e. incoming webhooks,\nin addition to the users who are present in `can_create_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                  ),
                ),
              ]),
              realm_can_manage_all_groups: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values)\ndefining the set of users who have permission to\nadminister all existing groups in this organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 305), only users who\nwere a member of the group or had the moderator role or above could\nexercise the permission on a given group.\n\nNew in Zulip 10.0 (feature level 299). Previously the\n`user_group_edit_policy` field controlled the permission\nto manage user groups. Valid values were as follows:\n\n- 1 = All members can create and edit user groups\n- 2 = Only organization administrators can create and edit\n  user groups\n- 3 = Only [full members][calc-full-member] can create and\n  edit user groups.\n- 4 = Only organization administrators and moderators can\n  create and edit user groups.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                  ),
                ),
              ]),
              realm_can_manage_billing_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to manage plans and billing in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 363). Previously, only owners\nand users with `is_billing_admin` property set to `true` were allowed to\nmanage plans and billing.\n',
                  ),
                ),
              ]),
              realm_can_create_public_channel_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create public\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 264). Previously\n`realm_create_public_stream_policy` field used to control the\npermission to create public channels.\n',
                  ),
                ),
              ]),
              realm_can_create_private_channel_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create private\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 266). Previously\n`realm_create_private_stream_policy` field used to control the\npermission to create private channels.\n',
                  ),
                ),
              ]),
              realm_can_create_web_public_channel_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create web-public\nchannels in this organization.\n\nHas no effect and should not be displayed in settings UI\nunless the Zulip server has the `WEB_PUBLIC_STREAMS_ENABLED`\nserver-level setting enabled and the organization has enabled\nthe `enable_spectator_access` realm setting.\n\n**Changes**: New in Zulip 10.0 (feature level 280). Previously\n`realm_create_web_public_stream_policy` field used to control\nthe permission to create web-public channels.\n',
                  ),
                ),
              ]),
              realm_can_resolve_topics_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to [resolve topics](/help/resolve-a-topic)\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 367). Previously, permission\nto resolve topics was controlled by the more general\n`can_move_messages_between_topics_group permission for moving messages`.\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_create_public_stream_policy: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nA deprecated representation of a superset of the users who\nhave permission to create public channels in the organization,\navailable for backwards-compatibility. Clients should use\n`can_create_public_channel_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Members only\n- 2 = Admins only\n- 3 = [Full members][calc-full-member] only\n- 4 = Admins and moderators only\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 264) and\nreplaced by `realm_can_create_public_channel_group`, which\nsupports finer resolution of configurations, resulting in this\nproperty being inaccurate following that transition.\n\nBefore Zulip 5.0 (feature level 102), permission to create\nchannels was controlled by the `realm_create_stream_policy` setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_create_private_stream_policy: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nA deprecated representation of a superset of the users who\nhave permission to create private channels in the organization,\navailable for backwards-compatibility. Clients should use\n`can_create_private_channel_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Members only\n- 2 = Admins only\n- 3 = [Full members][calc-full-member] only\n- 4 = Admins and moderators only\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 266) and\nreplaced by `realm_can_create_private_channel_group`, which\nsupports finer resolution of configurations, resulting in this\nproperty being inaccurate following that transition.\n\n**Changes**: Before Zulip 5.0 (feature level 102), permission to\ncreate channels was controlled by the `realm_create_stream_policy` setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_create_web_public_stream_policy: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nA deprecated representation of a superset of the users who\nhave permission to create web-public channels in the\norganization, available for backwards-compatibility. Clients\nshould use `can_create_web_public_channel_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 2 = Admins only\n- 4 = Admins and moderators only\n- 6 = Nobody\n- 7 = Owners only\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 280) and\nreplaced by `realm_can_create_web_public_channel_group`, which\nsupports finer resolution of configurations, resulting in this\nproperty being inaccurate following that transition.\n\n**Changes**: Added in Zulip 5.0 (feature level 103).\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_wildcard_mention_policy: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nA deprecated representation of a superset of the users who\nhave permission to use wildcard mentions in large channels,\navailable for backwards-compatibility. Clients should use\n`can_mention_many_users_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Any user can use wildcard mentions in large channels.\n- 2 = Only members can use wildcard mentions in large channels.\n- 3 = Only [full members][calc-full-member] can use wildcard mentions in large channels.\n- 5 = Only organization administrators can use wildcard mentions in large channels.\n- 6 = Nobody can use wildcard mentions in large channels.\n- 7 = Only organization administrators and moderators can use wildcard mentions in large channels.\n\nAll users will receive a warning/reminder when using\nmentions in large channels, even when permitted to do so.\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 352) and\nreplaced by `realm_can_mention_many_users_group`, which\nsupports finer resolution of configurations, resulting in this\nproperty being inaccurate following that transition.\n\nChannel administrators option removed in Zulip 6.0 (feature level 133).\n\nModerators option added in Zulip 4.0 (feature level 62).\n\nNew in Zulip 4.0 (feature level 33).\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_default_language: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe [organization language][org-lang] for automated messages and invitation emails.\n\n[org-lang]: /help/configure-organization-language\n',
                ),
              ),
              realm_welcome_message_custom_text: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThis organization's configured custom message for Welcome Bot\nto send to new user accounts, in Zulip Markdown format.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
                ),
              ),
              realm_description: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe description of the organization, used on login and registration pages.\n',
                ),
              ),
              realm_digest_emails_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization has enabled [weekly digest emails](/help/digest-emails).\n',
                ),
              ),
              realm_disallow_disposable_email_addresses: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization disallows disposable email\naddresses.\n',
                ),
              ),
              realm_email_changes_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether users are allowed to change their own email address in this\norganization. This is typically disabled for organizations that\nsynchronize accounts from LDAP or a similar corporate database.\n',
                ),
              ),
              realm_invite_required: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether an invitation is required to join this organization.\n',
                ),
              ),
              realm_create_multiuse_invite_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to create [reusable invitation\nlinks](/help/invite-new-users#create-a-reusable-invitation-link)\nto the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 209).\n',
                  ),
                ),
              ]),
              realm_media_preview_size: v.pipe(
                v.union([v.literal(100), v.literal(150), v.literal(200)]),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe organization's policy for the size of image and video\nthumbnails in messages, expressed as a percentage of the\ndefault height. Currently, only certain values are permitted.\n\n- `100`: 100% height (the default).\n- `150`: 150% height.\n- `200`: 200% height.\n\n**Changes**: New in Zulip 12.0 (feature level 469).\n",
                ),
              ),
              realm_inline_image_preview: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether this organization has been configured to enable\n[previews of linked images](/help/image-video-and-website-previews).\n',
                ),
              ),
              realm_inline_url_embed_preview: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether this organization has been configured to enable\n[previews of linked websites](/help/image-video-and-website-previews).\n',
                ),
              ),
              realm_topics_policy: v.pipe(
                v.picklist(['allow_empty_topic', 'disable_empty_topic']),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe organization\'s default policy for sending channel messages to the\n[empty "general chat" topic](/help/require-topics).\n\n- `"allow_empty_topic"`: Channel messages can be sent to the empty topic.\n- `"disable_empty_topic"`: Channel messages cannot be sent to the empty topic.\n\n**Changes**: New in Zulip 11.0 (feature level 392). Previously, this was\ncontrolled by the boolean `realm_mandatory_topics` setting, which is now\ndeprecated.\n',
                ),
              ),
              realm_mandatory_topics: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether [topics are required](/help/require-topics) for messages in this\norganization.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 392). This is now\ncontrolled by the realm `topics_policy` setting.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_message_retention_days: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe default [message retention policy](/help/message-retention-policy)\nfor this organization. It can have one special value:\n\n- `-1` denoting that the messages will be retained forever for this realm, by default.\n\n**Changes**: Prior to Zulip 3.0 (feature level 22), no limit was\nencoded as `null` instead of `-1`. Clients can correctly handle all\nserver versions by treating both `-1` and `null` as indicating\nunlimited message retention.\n',
                ),
              ),
              realm_name: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe name of the organization, used in login pages etc.\n',
                ),
              ),
              realm_require_e2ee_push_notifications: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether this realm is configured to disallow sending mobile\npush notifications through the legacy mobile push\nnotifications APIs. The new API uses end-to-end encryption\nto protect message content and metadata from being\naccessible to the push bouncer service, APNs, and FCM.\nClients that support the new E2EE API will use it\nautomatically regardless of this setting.\n\nIf `true`, legacy mobile push notifications will not be\nsent. Only updated version of clients (which support E2EE\npush notifications) will receive push notifications.\n\n**Changes**: In Zulip 12.1 (feature levels 500-501, and 504+), this\nsetting now completely disables legacy push notifications\nrather than sending them with redacted content.\n\nNew in Zulip 11.0 (feature level 409). Previously,\nthis behavior was available only via the\n`PUSH_NOTIFICATION_REDACT_CONTENT` global server setting.\n',
                ),
              ),
              realm_require_unique_names: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nIndicates whether the organization is configured to require users\nto have unique full names. If true, the server will reject attempts\nto create a new user, or change the name of an existing user, where\ndoing so would lead to two users whose names are identical modulo\ncase and unicode normalization.\n\n**Changes**: New in Zulip 9.0 (feature level 246). Previously, the Zulip\nserver could not be configured to enforce unique names.\n',
                ),
              ),
              realm_name_changes_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nIndicates whether users are\n[allowed to change](/help/restrict-name-and-email-changes) their name\nvia the Zulip UI in this organization. Typically disabled\nin organizations syncing this type of account information from\nan external user database like LDAP.\n',
                ),
              ),
              realm_avatar_changes_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nIndicates whether users are\n[allowed to change](/help/restrict-name-and-email-changes) their avatar\nvia the Zulip UI in this organization. Typically disabled\nin organizations syncing this type of account information from\nan external user database like LDAP.\n',
                ),
              ),
              realm_emails_restricted_to_domains: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether [new users joining](/help/restrict-account-creation#configuring-email-domain-restrictions)\nthis organization are required to have an email\naddress in one of the `realm_domains` configured for the organization.\n',
                ),
              ),
              realm_send_channel_events_messages: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nIndicates whether channel event messages are sent in this organization.\n\n**Changes**: New in Zulip 12.0 (feature level 434). Previously,\nchannel events were sent unconditionally.\n',
                ),
              ),
              realm_send_welcome_emails: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether or not this organization is configured to send the standard Zulip\n[welcome emails](/help/disable-welcome-emails) to new users joining the organization.\n',
                ),
              ),
              realm_message_content_allowed_in_email_notifications: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether notification emails in this organization are allowed to\ncontain Zulip the message content, or simply indicate that a new\nmessage was sent.\n',
                ),
              ),
              realm_enable_spectator_access: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether web-public channels and related anonymous access APIs/features\nare enabled in this organization.\n\nCan only be enabled if the `WEB_PUBLIC_STREAMS_ENABLED`\n[server setting][server-settings] is enabled on the Zulip\nserver. See also the `can_create_web_public_channel_group` realm\nsetting.\n\n**Changes**: New in Zulip 5.0 (feature level 109).\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n',
                ),
              ),
              realm_want_advertise_in_communities_directory: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization has given permission to be advertised in the\nZulip [communities directory](/help/communities-directory).\n\nUseful only to clients supporting changing this setting for the\norganization.\n\nGiving permission via this setting does not guarantee that an\norganization will be listed in the Zulip communities directory.\n\n**Changes**: New in Zulip 6.0 (feature level 129).\n',
                ),
              ),
              realm_video_chat_provider: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe configured [video call provider](/help/configure-call-provider) for the\norganization.\n\n- 0 = None\n- 1 = Jitsi Meet\n- 3 = Zoom (User OAuth integration)\n- 4 = BigBlueButton\n- 5 = Zoom (Server to Server OAuth integration)\n- 6 = Constructor Groups\n- 7 = Nextcloud Talk\n- 8 = Webex (User OAuth integration)\n- 9 = Google Meet (User OAuth integration)\n\nNote that only one of the [Zoom integrations][zoom-video-calls] can\nbe configured on a Zulip server.\n\nOnly the configured video call provider will successfully create calls\neven if other [call integrations][video-calls-production] are configured\non the server.\n\n**Changes**: In Zulip 13.0 (feature level 514), added the\nGoogle Meet option.\n\nIn Zulip 12.0 (feature level 493), added the\nWebex OAuth option.\n\nIn Zulip 12.0 (feature level 465), added the\nNextcloud Talk option.\n\nIn Zulip 12.0 (feature level 460), added the\nConstructor Groups option.\n\nIn Zulip 10.0 (feature level 353), added the Zoom Server\nto Server OAuth option.\n\nIn Zulip 3.0 (feature level 1), added the None option\nto disable video call UI.\n\n[zoom-video-calls]: https://zulip.readthedocs.io/en/latest/production/video-calls.html#zoom\n[video-calls-production]: https://zulip.readthedocs.io/en/latest/production/video-calls.html\n',
                ),
              ),
              realm_jitsi_server_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the custom Jitsi Meet server configured in this organization's\nsettings.\n\n`null`, the default, means that the organization is using the server-level\nconfiguration, `server_jitsi_server_url`. A correct client supporting only\nthe modern API should use `realm_jitsi_server_url ?? server_jitsi_server_url`\nto create calls.\n\n**Changes**: New in Zulip 8.0 (feature level 212). Previously, this was only\navailable as a server-level configuration, which was available via the\n`jitsi_server_url` field.\n",
                ),
              ),
              realm_gif_rating_policy: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nMaximum rating of the GIFs that will be retrieved by the\nGIPHY and Tenor integrations in this organization.\n\n**Changes**: Before Zulip 12.0 (feature level 453), this was called\n`realm_giphy_rating`.\n\n**Changes**: Before Zulip 12.0 (feature level 442), this was only used by\nthe Giphy integration.\n\nNew in Zulip 4.0 (feature level 55).\n',
                ),
              ),
              realm_waiting_period_threshold: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nMembers whose accounts have been created at least this many days ago\nwill be treated as [full members][calc-full-member]\nfor the purpose of settings that restrict access to new members.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                ),
              ),
              realm_digest_weekday: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe day of the week when the organization will send\nits weekly digest email to inactive users.\n',
                ),
              ),
              realm_direct_message_initiator_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to start a new direct message conversation\ninvolving other non-bot users. Users who are outside this group and attempt\nto send the first direct message to a given collection of recipient users\nwill receive an error, unless all other recipients are bots or the sender.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_direct_message_permission_group: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to fully use direct messages. Users outside\nthis group can only send direct messages to conversations where all the\nrecipients are in this group, are bots, or are the sender, ensuring that\nevery direct message conversation will be visible to at least one user in\nthis group.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                  ),
                ),
                GroupSettingValueSchema,
              ]),
              realm_default_code_block_language: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe default pygments language code to be used for code blocks in this\norganization. If an empty string, no default has been set.\n\n**Changes**: Prior to Zulip 8.0 (feature level 195), a server bug meant\nthat both `null` and an empty string could represent that no default was\nset for this realm setting. Clients supporting older server versions\nshould treat either value (`null` or `""`) as no default being set.\n',
                ),
              ),
              realm_message_content_delete_limit_seconds: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nMessages sent more than this many seconds ago cannot be deleted\nwith this organization's\n[message deletion policy](/help/restrict-message-editing-and-deletion).\n\nWill not be 0. A `null` value means no limit: messages can be deleted\nregardless of how long ago they were sent.\n\n**Changes**: No limit was represented using the\nspecial value `0` before Zulip 5.0 (feature level 100).\n",
                ),
              ),
              realm_authentication_methods: v.pipe(
                v.record(v.string(), RealmAuthenticationMethodSchema),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nDictionary of authentication method keys mapped to dictionaries that\ndescribe the properties of the named authentication method for the\norganization - its enabled status and availability for use by the\norganization.\n\nClients should use this to implement server-settings UI to change which\nmethods are enabled for the organization. For authentication UI itself,\nclients should use the pre-authentication metadata returned by\n[`GET /server_settings`](/api/get-server-settings).\n\n**Changes**: In Zulip 9.0 (feature level 241), the values in this\ndictionary were changed. Previously, the values were a simple boolean\nindicating whether the backend is enabled or not.\n',
                ),
              ),
              realm_allow_message_editing: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nWhether this organization's [message edit policy][config-message-editing]\nallows editing the content of messages.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n",
                ),
              ),
              realm_message_content_edit_limit_seconds: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nMessages sent more than this many seconds ago cannot be edited\nwith this organization's\n[message edit policy](/help/restrict-message-editing-and-deletion).\n\nWill not be `0`. A `null` value means no limit, so messages can be edited\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: Before Zulip 6.0 (feature level 138), no limit was\nrepresented using the special value `0`.\n",
                ),
              ),
              realm_move_messages_within_stream_limit_seconds: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nMessages sent more than this many seconds ago cannot be moved within a\nchannel to another topic by users who have permission to do so based on this\norganization's [topic edit policy](/help/restrict-moving-messages). This\nsetting does not affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so message topics can be\nedited regardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, this time\nlimit was always 72 hours for users who were not administrators or\nmoderators.\n",
                ),
              ),
              realm_move_messages_between_streams_limit_seconds: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nMessages sent more than this many seconds ago cannot be moved between\nchannels by users who have permission to do so based on this organization's\n[message move policy](/help/restrict-moving-messages). This setting does\nnot affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so messages can be moved\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, there was\nno time limit for moving messages between channels for users with permission\nto do so.\n",
                ),
              ),
              realm_enable_read_receipts: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nWhether read receipts is enabled in the organization or not.\n\nIf disabled, read receipt data will be unavailable to clients, regardless\nof individual users' personal read receipt settings. See also the\n`send_read_receipts` setting within `realm_user_settings_defaults`.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
                ),
              ),
              realm_icon_url: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the organization's [profile icon](/help/create-your-organization-profile).\n",
                ),
              ),
              realm_icon_source: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nString indicating whether the organization\'s\n[profile icon](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the organization\'s icon.\n\n- "G" means generated by Gravatar (the default).\n- "U" means uploaded by an organization administrator.\n',
                ),
              ),
              realm_workplace_users_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who will be considered as workplace users for billing.\n\n**Changes**: New in Zulip 12.0 (feature level 477).\n',
                  ),
                ),
              ]),
              max_icon_file_size_mib: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe maximum file size allowed for the organization's\nicon. Useful for UI allowing editing the organization's icon.\n\n**Changes**: New in Zulip 5.0 (feature level 72). Previously,\nthis was called `max_icon_file_size`.\n",
                ),
              ),
              realm_logo_url: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the organization's wide logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                ),
              ),
              realm_logo_source: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nString indicating whether the organization\'s\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                ),
              ),
              realm_night_logo_url: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the organization's dark theme wide-format logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                ),
              ),
              realm_night_logo_source: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nString indicating whether the organization\'s dark theme\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                ),
              ),
              max_logo_file_size_mib: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum file size allowed for the uploaded organization logos.\n\n**Changes**: New in Zulip 5.0 (feature level 72). Previously,\nthis was called `max_logo_file_size`.\n',
                ),
              ),
              realm_bot_domain: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe fake email domain that will be used for new bots created this\norganization. Useful for UI for creating bots.\n',
                ),
              ),
              realm_uri: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe URL for the organization. Alias of `realm_url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 257). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_url: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe URL for the organization.\n\n**Changes**: New in Zulip 9.0 (feature level 257), replacing the\ndeprecated `realm_uri`.\n',
                ),
              ),
              realm_uuid: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nA unique identifier for the organization, expected to be stable\neven if the organization migrates between hosting environments.\n\nUsed as the salt for Jdenticon avatars; Clients that prefer to compute\nJdenticon avatars may use `{realm_uuid}:{user_id}` as the Jdenticon key.\n\n**Changes**: New in Zulip 12.0 (feature level 466).\n',
                ),
              ),
              realm_available_video_chat_providers: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        name: v.pipe(
                          v.string(),
                          v.description('The name of the video call provider.\n'),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The ID of the video call provider.\n'),
                        ),
                      }),
                    ),
                    v.description(
                      '`{provider_name}`: Dictionary containing the details of the\nvideo call provider with the name of the chat provider as\nthe key.\n',
                    ),
                  ),
                ),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nDictionary where each entry describes a supported [video call\nprovider](/help/configure-call-provider) that is configured on this\nserver and could be selected by an organization administrator.\n\nUseful for administrative settings UI that allows changing the realm\nsetting `video_chat_provider`.\n',
                ),
              ),
              realm_presence_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether online presence of other users is shown in this\norganization.\n',
                ),
              ),
              settings_send_digest_emails: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether this Zulip server is configured to allow organizations to\nenable [digest emails](/help/digest-emails).\n\nRelevant for administrative settings UI that can change the digest\nemail settings.\n',
                ),
              ),
              realm_email_auth_enabled: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization has enabled Zulip's default email and password\nauthentication feature. Determines whether Zulip stores a password\nfor the user and clients should offer any UI for changing the user's\nZulip password.\n",
                ),
              ),
              realm_password_auth_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization allows any sort of password-based\nauthentication (whether via EmailAuthBackend or LDAP passwords).\n\nDetermines whether a client might ever need to display a password prompt\n(clients will primarily look at this attribute in [server_settings](/api/get-server-settings)\nbefore presenting a login page).\n',
                ),
              ),
              realm_push_notifications_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether push notifications are enabled for this organization. Typically\n`true` for Zulip Cloud and self-hosted realms that have a valid\nregistration for the [Mobile push notifications\nservice](https://zulip.readthedocs.io/en/latest/production/mobile-push-notifications.html),\nand `false` for self-hosted servers that do not.\n\n**Changes**: Before Zulip 8.0 (feature level 231), this incorrectly was\n`true` for servers that were partly configured to use the Mobile Push\nNotifications Service but not properly registered.\n',
                ),
              ),
              realm_push_notifications_enabled_end_timestamp: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nIf the server expects the realm's push notifications access to end at a\ndefinite time in the future, the UNIX timestamp (UTC) at which this is\nexpected to happen. Mobile clients should use this field to display warnings\nto users when the indicated timestamp is near.\n\n**Changes**: New in Zulip 8.0 (feature level 231).\n",
                ),
              ),
              realm_upload_quota_mib: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe total quota for uploaded files in this organization.\n\nClients are not responsible for checking this quota; it is included\nin the API only for display purposes.\n\nIf `null`, there is no limit.\n\n**Changes**: Before Zulip 9.0 (feature level 251), this field\nwas incorrectly measured in bytes, not MiB.\n\nNew in Zulip 5.0 (feature level 72). Previously,\nthis was called `realm_upload_quota`.\n',
                ),
              ),
              realm_org_type: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe [organization type](/help/organization-type) for the realm.\nUseful only to clients supporting changing this setting for the\norganization, or clients implementing onboarding content or\nother features that varies with organization type.\n\n- 0 = Unspecified\n- 10 = Business\n- 20 = Open-source project\n- 30 = Education (non-profit)\n- 35 = Education (for-profit)\n- 40 = Research\n- 50 = Event or conference\n- 60 = Non-profit (registered)\n- 70 = Government\n- 80 = Political group\n- 90 = Community\n- 100 = Personal\n- 1000 = Other\n\n**Changes**: New in Zulip 6.0 (feature level 128).\n',
                ),
              ),
              realm_owner_full_content_access: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization's security model allows owners to access\nall private content in this organization.\n\nNote that this security model configuration can only be changed\nvia a command-line management command.\n\n**Changes**: New in Zulip 12.0 (feature level 438).\n",
                ),
              ),
              realm_plan_type: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe plan type of the organization.\n\n- 1 = Self-hosted organization (SELF_HOSTED)\n- 2 = Zulip Cloud free plan (LIMITED)\n- 3 = Zulip Cloud Standard plan (STANDARD)\n- 4 = Zulip Cloud Standard plan, sponsored for free (STANDARD_FREE)\n',
                ),
              ),
              realm_enable_guest_user_dm_warning: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether clients should show a warning when a user is composing\na DM to a guest user in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 348).\n',
                ),
              ),
              realm_enable_guest_user_indicator: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether clients should display "(guest)" after the names of\nguest users to prominently highlight their status.\n\n**Changes**: New in Zulip 8.0 (feature level 216).\n',
                ),
              ),
              realm_can_access_all_users_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to access all users in the\norganization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 225).\n',
                  ),
                ),
              ]),
              realm_can_summarize_topics_group: v.intersect([
                GroupSettingValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to use AI summarization.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                  ),
                ),
              ]),
              zulip_plan_is_not_limited: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization is using a limited (Zulip Cloud Free) plan.\n',
                ),
              ),
              upgrade_text_for_wide_organization_logo: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nText to use when displaying UI for wide organization logos, a feature\nthat is currently not available on the Zulip Cloud Free plan.\n\nUseful only for clients supporting administrative UI for uploading\na new wide organization logo to brand the organization.\n',
                ),
              ),
              realm_default_external_accounts: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        name: v.pipe(
                          v.string(),
                          v.description('The name of the external account provider\n'),
                        ),
                        text: v.pipe(
                          v.string(),
                          v.description('The text describing the external account.\n'),
                        ),
                        hint: v.pipe(
                          v.string(),
                          v.description(
                            'The help text to be displayed for the\ncustom profile field in user-facing\nsettings UI for configuring custom\nprofile fields for this account.\n',
                          ),
                        ),
                        url_pattern: v.pipe(
                          v.string(),
                          v.description(
                            'The regex pattern of the URL of a profile page\non the external site.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      '`{site_name}`: Dictionary containing the details of the\ndefault external account provider with the name of the\nwebsite as the key.\n',
                    ),
                  ),
                ),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nDictionary where each entry describes a default external\naccount type that can be configured with Zulip's [custom\nprofile fields feature](/help/custom-profile-fields).\n\n**Changes**: New in Zulip 2.1.0.\n",
                ),
              ),
              realm_default_avatar_source: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe avatar data source type for new users.\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n\nNote that "U" is not a supported value here, since there is\nno such thing as a "default" user-uploaded avatar.\n\n**Changes**: New in Zulip 12.0 (feature level 456).\n',
                ),
              ),
              jitsi_server_url: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe base URL to be used to create Jitsi video calls. Equals\n`realm_jitsi_server_url ?? server_jitsi_server_url`.\n\n**Changes**: Deprecated in Zulip 8.0 (feature level 212) and will\neventually be removed. Previously, the Jitsi server to use was not\nconfigurable on a per-realm basis, and this field contained the server's\nconfigured Jitsi server. (Which is now provided as\n`server_jitsi_server_url`). Clients supporting older versions should fall\nback to this field when creating calls: using `realm_jitsi_server_url ??\nserver_jitsi_server_url` with newer servers and using `jitsi_server_url`\nwith servers below feature level 212.\n",
                ),
                v.metadata({ deprecated: true }),
              ),
              development_environment: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether this Zulip server is a development environment. Used\nto control certain features or UI (such as error popups)\nthat should only apply when connected to a Zulip development\nenvironment.\n',
                ),
              ),
              server_generation: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nA timestamp indicating when the process hosting this\nevent queue was started. Clients will likely only find\nthis value useful for inclusion in detailed error reports.\n',
                ),
              ),
              password_min_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThis Zulip server's configured minimum required length for passwords.\nNecessary for password change UI to show whether the password\nwill be accepted.\n",
                ),
              ),
              password_max_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThis Zulip server's configured maximum length for passwords.\nNecessary for password change UI to show whether the password\nwill be accepted.\n\n**Changes**: New in Zulip 10.0 (feature level 338).\n",
                ),
              ),
              password_min_guesses: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThis Zulip server's configured minimum `zxcvbn` minimum guesses.\nNecessary for password change UI to show whether the password\nwill be accepted.\n",
                ),
              ),
              gif_rating_policy_options: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        name: v.pipe(
                          v.string(),
                          v.description('The description of the rating option.\n'),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The ID of the rating option.\n'),
                        ),
                      }),
                    ),
                    v.description(
                      '`{rating_name}`: Dictionary containing the details of the\nrating with the name of the rating as\nthe key.\n',
                    ),
                  ),
                ),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nDictionary where each entry describes a valid rating configuration\nthat is available on this server and could be selected by an\norganization administrator.\n\nUseful for administrative settings UI that allows changing the\nallowed rating of GIFs.\n\n**Changes**: Before Zulip 12.0 (feature level 453), this was\ncalled `gif_rating_options`.\n\n**Changes**: Before Zulip 12.0 (feature level 442), this was called\n`giphy_rating_options` and only supported the original GIPHY gif picker\nintegration.\n\n`giphy_rating_options` was new in Zulip 4.0 (feature level 55).\n',
                ),
              ),
              max_file_upload_size_mib: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum file size that can be uploaded to this Zulip organization.\n',
                ),
              ),
              max_avatar_file_size_mib: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum avatar size that can be uploaded to this Zulip server.\n',
                ),
              ),
              server_inline_image_preview: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server is configured with support for inline image previews.\nClients containing administrative UI for changing\n`realm_inline_image_preview` should consult this field before offering\nthat feature.\n',
                ),
              ),
              server_inline_url_embed_preview: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server is configured with support for inline URL previews.\nClients containing administrative UI for changing\n`realm_inline_url_embed_preview` should consult this field before offering\nthat feature.\n',
                ),
              ),
              server_thumbnail_formats: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      name: v.pipe(
                        v.string(),
                        v.description('The file path component of the thumbnail format.\n'),
                      ),
                      max_width: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The maximum width of this format.\n'),
                      ),
                      max_height: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The maximum height of this format.\n'),
                      ),
                      format: v.pipe(v.string(), v.description('The extension of this format.\n')),
                      animated: v.pipe(
                        v.boolean(),
                        v.description(
                          'If this file format is animated. These formats\nare only generated for uploaded images which\nthemselves are animated.\n',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nA list describing the image formats that uploaded\nimages will be thumbnailed into. Any image with a\nsource starting with `/user_uploads/thumbnail/` can\nhave its last path component replaced with any of the\nnames contained in this list, to obtain the desired\nthumbnail size.\n\nSee [Images in Markdown messages](/api/message-formatting#images)\nfor details of how Zulip renders images, and how\nclients should handle them.\n\n**Changes**: New in Zulip 9.0 (feature level 273).\n',
                ),
              ),
              server_avatar_changes_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server allows avatar changes. Similar to\n`realm_avatar_changes_disabled` but based on the `AVATAR_CHANGES_DISABLED`\nZulip server level setting.\n',
                ),
              ),
              server_name_changes_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server allows name changes. Similar to\n`realm_name_changes_disabled` but based on the `NAME_CHANGES_DISABLED`\nZulip server level setting.\n',
                ),
              ),
              server_needs_upgrade: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server is running an old version based on the Zulip\n[server release lifecycle](https://zulip.readthedocs.io/en/latest/overview/release-lifecycle.html#upgrade-nag),\nsuch that the web app will display to the current user a prominent warning.\n\n**Changes**: New in Zulip 5.0 (feature level 74).\n',
                ),
              ),
              server_web_public_streams_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe value of the `WEB_PUBLIC_STREAMS_ENABLED` Zulip server level\nsetting. A server that has disabled this setting intends to not offer [web\npublic channels](/help/public-access-option) to realms it hosts. (Zulip Cloud\ndefaults to `true`; self-hosted servers default to `false`).\n\nClients should use this to determine whether to offer UI for the\nrealm-level setting for enabling web-public channels\n(`realm_enable_spectator_access`).\n\n**Changes**: New in Zulip 5.0 (feature level 110).\n',
                ),
              ),
              server_emoji_data_url: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe URL to a JSON file that describes which emoji names map to which\nemoji codes, for all Unicode emoji this Zulip server accepts.\n\nThe data at the given URL is a JSON object with one property, `code_to_names`.\nThe value of that property is a JSON object where each key is an\n[emoji code](/api/add-reaction#parameter-emoji_code) for an available\nUnicode emoji, and each value is the corresponding\n[emoji names](/api/add-reaction#parameter-emoji_name) for this emoji,\nwith the canonical name for the emoji always appearing first.\n\nThe HTTP response at that URL will have appropriate HTTP caching headers, such\nany HTTP implementation should get a cached version if emoji haven't changed\nsince the last request.\n\n**Changes**: New in Zulip 6.0 (feature level 140).\n",
                ),
              ),
              server_google_meet_app_internal: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nWhether a configured Google Meet video call integration should be\nconsidered to have an internal, workspace-restricted audience.\n\nClients should use this to warn users that the video call feature\nis restricted to a particular Google Workspace before starting the\nGoogle OAuth flow for the Google Meet video call integration.\n\n**Changes**: New in Zulip 13.0 (feature level 514).\n',
                ),
              ),
              server_jitsi_server_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the Jitsi server that the Zulip server is configured to use by\ndefault; the organization-level setting `realm_jitsi_server_url` takes\nprecedence over this setting when both are set.\n\n**Changes**: New in Zulip 8.0 (feature level 212). Previously, this value\nwas available as the now-deprecated `jitsi_server_url`.\n',
                ),
              ),
              server_can_summarize_topics: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`\n\nWhether topic summarization is enabled in the server or\nnot depending upon whether `TOPIC_SUMMARIZATION_MODEL`\nis set or not.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                ),
              ),
              event_queue_longpoll_timeout_seconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nRecommended client-side HTTP request timeout for [`GET /events`](/api/get-events) calls.\nThis is guaranteed to be somewhat greater than the heartbeat timeout. It is important\nthat clients respect this parameter, so that increases in the heartbeat timeout do not\nbreak clients.\n\n**Changes**: New in Zulip 5.0 (feature level 74). Previously,\nthis was hardcoded to 90 seconds, and clients should use that as a fallback\nvalue when interacting with servers where this field is not present.\n',
                ),
              ),
              realm_billing: v.pipe(
                v.partial(
                  v.strictObject({
                    has_pending_sponsorship_request: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether there is a pending sponsorship request for the organization. Note that\nthis field will always be `false` if the user is not in `can_manage_billing_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 363).\n',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Present if `realm_billing` is present in `fetch_event_types`.\n\nA dictionary containing billing information of the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 363).\n',
                ),
              ),
              realm_moderation_request_channel_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe ID of the private channel to which messages flagged by users for\nmoderation are sent. Moderators can use this channel to review and\nact on reported content.\n\nWill be `-1` if moderation requests are disabled.\n\nClients should check whether moderation requests are disabled to\ndetermine whether to present a "report message" feature in their UI\nwithin a given organization.\n\n**Changes**: New in Zulip 10.0 (feature level 331). Previously,\nno "report message" feature existed in Zulip.\n',
                ),
              ),
              realm_new_stream_announcements_stream_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe ID of the channel to which automated messages announcing the\n[creation of new channels][new-channel-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-channel-announce]: /help/configure-automated-notices#new-channel-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed 'realm_notifications_stream_id'\nto `realm_new_stream_announcements_stream_id`.\n",
                ),
              ),
              realm_signup_announcements_stream_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Present if `realm` is present in `fetch_event_types`.\n\nThe ID of the channel to which automated messages announcing\nthat [new users have joined the organization][new-user-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-user-announce]: /help/configure-automated-notices#new-user-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed\n'realm_signup_notifications_stream_id' to `realm_signup_announcements_stream_id`.\n",
                ),
              ),
              realm_zulip_update_announcements_stream_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nThe ID of the channel to which automated messages announcing\nnew features or other end-user updates about the Zulip software are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n**Changes**: New in Zulip 9.0 (feature level 242).\n',
                ),
              ),
              realm_empty_topic_display_name: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nClients declaring the `empty_topic_name` client capability\nshould use the value of `realm_empty_topic_display_name` to\ndetermine how to display the empty string topic.\n\nClients not declaring the `empty_topic_name` client capability\nreceive `realm_empty_topic_display_name` value as the topic name\nreplacing empty string.\n\n**Changes**: New in Zulip 10.0 (feature level 334). Previously,\nthe empty string was not a valid topic name.\n',
                ),
              ),
              realm_user_settings_defaults: v.pipe(
                v.partial(
                  v.strictObject({
                    twenty_four_hour_time: v.pipe(
                      v.nullable(v.boolean()),
                      v.description(
                        "Whether time should be [displayed in 24-hour notation](/help/change-the-time-format).\n\nA `null` value indicates that the client should use the default time\nformat for the user's locale.\n\n**Changes**: Prior to Zulip 11.0 (feature level 408), `null`\nwas not a valid value for this setting. Note that it was not possible\nto actually set the time format to `null` at this feature level.\n\nNew in Zulip 5.0 (feature level 99). This value was previously\navailable as `realm_default_twenty_four_hour_time` in the top-level\nresponse object (only when `realm` was present in\n`fetch_event_types`).\n",
                      ),
                    ),
                    web_mark_read_on_scroll_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Whether or not to mark messages as read when the user scrolls through their\nfeed.\n\n- 1 - Always\n- 2 - Only in conversation views\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 175). Previously, there was no\nway for the user to configure this behavior on the web, and the Zulip web and\ndesktop apps behaved like the "Always" setting when marking messages as read.\n',
                      ),
                    ),
                    web_channel_default_view: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Web/desktop app setting controlling the default navigation\nbehavior when clicking on a channel link.\n\n- 1 - Top topic in the channel\n- 2 - Channel feed\n- 3 - List of topics\n- 4 - Top unread topic in channel\n\n**Changes**: The "Top unread topic in channel" is new in Zulip 11.0\n(feature level 401).\n\nIn Zulip 11.0 (feature level 383), we added a new option "List of topics"\nto this setting.\n\nNew in Zulip 9.0 (feature level 269). Previously, this\nwas not configurable, and every user had the "Channel feed" behavior.\n',
                      ),
                    ),
                    starred_message_counts: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether clients should display the [number of starred\nmessages](/help/star-a-message#display-the-number-of-starred-messages).\n',
                      ),
                    ),
                    receives_typing_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user is configured to receive typing notifications from\nother users. The server will only deliver typing notifications events\nto users who for whom this is enabled.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were\nonly options to disable sending typing notifications.\n',
                      ),
                    ),
                    web_suggest_update_timezone: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user should be shown an alert, offering to update their\n[profile time zone](/help/change-your-timezone), when the time displayed\nfor the profile time zone differs from the current time displayed by the\ntime zone configured on their device.\n\n**Changes**: New in Zulip 10.0 (feature level 329).\n',
                      ),
                    ),
                    fluid_layout_width: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether to use the [maximum available screen width](/help/enable-full-width-display)\nfor the web app's center panel (message feed, recent conversations) on wide screens.\n",
                      ),
                    ),
                    high_contrast_mode: v.pipe(
                      v.boolean(),
                      v.description(
                        "This setting is reserved for use to control variations in Zulip's design\nto help visually impaired users.\n",
                      ),
                    ),
                    web_font_size_px: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'User-configured primary `font-size` for the web application, in pixels.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, font size was\nonly adjustable via browser zoom. Note that this setting was not fully\nimplemented at this feature level.\n',
                      ),
                      v.metadata({ examples: [14] }),
                    ),
                    web_line_height_percent: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'User-configured primary `line-height` for the web application, in percent, so a\nvalue of 120 represents a `line-height` of 1.2.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, line height was\nnot user-configurable. Note that this setting was not fully implemented at this\nfeature level.\n',
                      ),
                      v.metadata({ examples: [122] }),
                    ),
                    color_scheme: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Controls which [color theme](/help/dark-theme) to use.\n\n- 1 - Automatic\n- 2 - Dark theme\n- 3 - Light theme\n\nAutomatic detection is implementing using the standard `prefers-color-scheme`\nmedia query.\n',
                      ),
                    ),
                    translate_emoticons: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether to [translate emoticons to emoji](/help/configure-emoticon-translations)\nin messages the user sends.\n',
                      ),
                    ),
                    display_emoji_reaction_users: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether to display the names of reacting users on a message.\n\nWhen enabled, clients should display the names of reacting\nusers, rather than a count, for messages with few total\nreactions. The ideal cutoff may depend on the space\navailable for displaying reactions; the official web\napplication displays names when 3 or fewer total reactions\nare present with this setting enabled.\n\n**Changes**: New in Zulip 6.0 (feature level 125).\n',
                      ),
                    ),
                    default_language: v.pipe(
                      v.string(),
                      v.description(
                        'What [default language](/help/change-your-language) to use for the account.\n\nThis controls both the Zulip UI as well as email notifications sent to the user.\n\nThe value needs to be a standard language code that the Zulip server has\ntranslation data for; for example, `"en"` for English or `"de"` for German.\n',
                      ),
                    ),
                    web_home_view: v.pipe(
                      v.string(),
                      v.description(
                        'The [home view](/help/configure-home-view) used when opening a new\nZulip web app window or hitting the `Esc` keyboard shortcut repeatedly.\n\n- "recent" - Recent conversations view\n- "inbox" - Inbox view\n- "all_messages" - Combined feed view\n\n**Changes**: Before Zulip 12.0 (feature level 454), the Recent\nview had `"recent_topics"` as its string encoding.\n\nNew in Zulip 8.0 (feature level 219). Previously, this was\ncalled `default_view`, which was new in Zulip 4.0 (feature level 42).\n',
                      ),
                    ),
                    web_escape_navigates_to_home_view: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the escape key navigates to the\n[configured home view](/help/configure-home-view).\n\n**Changes**: New in Zulip 8.0 (feature level 219). Previously, this\nwas called `escape_navigates_to_default_view`, which was new in Zulip\n5.0 (feature level 107).\n',
                      ),
                    ),
                    left_side_userlist: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the users list on left sidebar in narrow windows.\n\nThis feature is not heavily used and is likely to be reworked.\n',
                      ),
                    ),
                    emojiset: v.pipe(
                      v.string(),
                      v.description(
                        'The user\'s configured [emoji set](/help/emoji-and-emoticons#use-emoticons),\nused to display emoji to the user everywhere they appear in the UI.\n\n- "google" - Google modern\n- "twitter" - Twitter\n- "text" - Plain text\n',
                      ),
                    ),
                    demote_inactive_streams: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Whether to [hide inactive channels](/help/manage-inactive-channels) in the left sidebar.\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n',
                      ),
                    ),
                    user_list_style: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The style selected by the user for the right sidebar user list.\n\n- 1 - Compact\n- 2 - With status\n- 3 - With avatar and status\n\n**Changes**: New in Zulip 6.0 (feature level 141).\n',
                      ),
                    ),
                    web_animate_image_previews: v.pipe(
                      v.string(),
                      v.description(
                        'Controls how animated images should be played in the message feed in the web/desktop application.\n\n- "always" - Always play the animated images in the message feed.\n- "on_hover" - Play the animated images on hover over them in the message feed.\n- "never" - Never play animated images in the message feed.\n\n**Changes**: New in Zulip 9.0 (feature level 275).\n',
                      ),
                    ),
                    web_stream_unreads_count_display_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Configuration for which channels should be displayed with a numeric unread count in the left sidebar.\nChannels that do not have an unread count will have a simple dot indicator for whether there are any\nunread messages.\n\n- 1 - All channels\n- 2 - Unmuted channels and topics\n- 3 - No channels\n\n**Changes**: New in Zulip 8.0 (feature level 210).\n',
                      ),
                    ),
                    hide_ai_features: v.pipe(
                      v.boolean(),
                      v.description(
                        'Controls whether user wants AI features like topic summarization to\nbe hidden in all Zulip clients.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                      ),
                    ),
                    web_inbox_show_channel_folders: v.pipe(
                      v.boolean(),
                      v.description(
                        "Determines whether [channel folders](/help/channel-folders)\nare used to organize how conversations with unread messages\nare displayed in the web/desktop application's Inbox view.\n\n**Changes**: New in Zulip 12.0 (feature level 431).\n",
                      ),
                    ),
                    web_left_sidebar_topics_order: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Whether the web/desktop application's left sidebar lists a\nchannel's resolved topics after its unresolved ones.\nSubscriptions can override this per channel with the\nsubscription property of the same name.\n\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
                      ),
                    ),
                    web_left_sidebar_show_channel_folders: v.pipe(
                      v.boolean(),
                      v.description(
                        "Determines whether [channel folders](/help/channel-folders)\nare used to organize how channels are displayed in the\nweb/desktop application's left sidebar.\n\n**Changes**: New in Zulip 11.0 (feature level 411).\n",
                      ),
                    ),
                    web_left_sidebar_unreads_count_summary: v.pipe(
                      v.boolean(),
                      v.description(
                        "Determines whether the web/desktop application's left sidebar displays\nthe unread message count summary.\n\n**Changes**: New in Zulip 11.0 (feature level 398).\n",
                      ),
                    ),
                    enable_stream_desktop_notifications: v.pipe(
                      v.boolean(),
                      v.description('Enable visual desktop notifications for channel messages.\n'),
                    ),
                    enable_stream_email_notifications: v.pipe(
                      v.boolean(),
                      v.description('Enable email notifications for channel messages.\n'),
                    ),
                    enable_stream_push_notifications: v.pipe(
                      v.boolean(),
                      v.description('Enable mobile notifications for channel messages.\n'),
                    ),
                    enable_stream_audible_notifications: v.pipe(
                      v.boolean(),
                      v.description('Enable audible desktop notifications for channel messages.\n'),
                    ),
                    notification_sound: v.pipe(
                      v.string(),
                      v.description('Notification sound name.\n'),
                    ),
                    enable_desktop_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable visual desktop notifications for direct messages and @-mentions.\n',
                      ),
                    ),
                    enable_sounds: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable audible desktop notifications for direct messages and\n@-mentions.\n',
                      ),
                    ),
                    enable_offline_email_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable email notifications for direct messages and @-mentions received\nwhen the user is offline.\n',
                      ),
                    ),
                    enable_offline_push_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable mobile notification for direct messages and @-mentions received\nwhen the user is offline.\n',
                      ),
                    ),
                    enable_online_push_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable mobile notification for direct messages and @-mentions received\nwhen the user is online.\n',
                      ),
                    ),
                    enable_followed_topic_desktop_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable visual desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    enable_followed_topic_email_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable email notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    enable_followed_topic_push_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable push notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    enable_followed_topic_audible_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable audible desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    enable_digest_emails: v.pipe(
                      v.boolean(),
                      v.description('Enable digest emails when the user is away.\n'),
                    ),
                    enable_marketing_emails: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable marketing emails. Has no function outside Zulip Cloud.\n',
                      ),
                    ),
                    enable_login_emails: v.pipe(
                      v.boolean(),
                      v.description('Enable email notifications for new logins to account.\n'),
                    ),
                    message_content_in_email_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        "Include the message's content in email notifications for new messages.\n",
                      ),
                    ),
                    pm_content_in_desktop_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Include content of direct messages in desktop notifications.\n',
                      ),
                    ),
                    wildcard_mentions_notify: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether wildcard mentions (E.g. @**all**) should send notifications\nlike a personal mention.\n',
                      ),
                    ),
                    enable_followed_topic_wildcard_mentions_notify: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether wildcard mentions (e.g., @**all**) in messages sent to followed topics\nshould send notifications like a personal mention.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                      ),
                    ),
                    desktop_icon_count_display: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Unread count badge (appears in desktop sidebar and browser tab)\n\n- 1 - All unread messages\n- 2 - DMs, mentions, and followed topics\n- 3 - DMs and mentions\n- 4 - None\n\n**Changes**: In Zulip 8.0 (feature level 227), added `DMs, mentions,\nand followed topics` option, renumbering the options to insert it in\norder.\n',
                      ),
                    ),
                    realm_name_in_email_notifications_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Whether to [include organization name in subject of message notification\nemails](/help/email-notifications#include-organization-name-in-subject-line).\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 168), replacing the\nprevious `realm_name_in_notifications` boolean;\n`true` corresponded to `Always`, and `false` to `Never`.\n',
                      ),
                    ),
                    automatically_follow_topics_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Which [topics to follow automatically](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
                      ),
                    ),
                    automatically_unmute_topics_in_muted_streams_policy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Which [topics to unmute automatically in muted channels](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
                      ),
                    ),
                    automatically_follow_topics_where_mentioned: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the server will automatically mark the user as following\ntopics where the user is mentioned.\n\n**Changes**: New in Zulip 8.0 (feature level 235).\n',
                      ),
                    ),
                    resolved_topic_notice_auto_read_policy: v.pipe(
                      v.string(),
                      v.description(
                        'Controls whether the resolved-topic notices are marked as read.\n\n- "always" - Always mark resolved-topic notices as read.\n- "except_followed" - Mark resolved-topic notices as read in topics not followed by the user.\n- "never" - Never mark resolved-topic notices as read.\n\n**Changes**: New in Zulip 11.0 (feature level 385).\n',
                      ),
                    ),
                    presence_enabled: v.pipe(
                      v.boolean(),
                      v.description('Display the presence status to other users when online.\n'),
                    ),
                    enter_sends: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user setting for [sending on pressing Enter](/help/configure-send-message-keys)\nin the compose box is enabled.\n',
                      ),
                    ),
                    enable_drafts_synchronization: v.pipe(
                      v.boolean(),
                      v.description(
                        'A boolean parameter to control whether synchronizing drafts is enabled for\nthe user. When synchronization is disabled, all drafts stored in the server\nwill be automatically deleted from the server.\n\nThis does not do anything (like sending events) to delete local copies of\ndrafts stored in clients.\n',
                      ),
                    ),
                    email_notifications_batching_period_seconds: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The duration (in seconds) for which the server should wait to batch\nemail notifications before sending them.\n',
                      ),
                    ),
                    available_notification_sounds: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Array containing the names of the notification sound options\nsupported by this Zulip server. Only relevant to support UI\nfor configuring notification sounds.\n',
                      ),
                    ),
                    emojiset_choices: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.strictObject({
                              key: v.pipe(
                                v.string(),
                                v.description(
                                  'The key or the name of the emoji set which will be the value\nof `emojiset` if this emoji set is chosen.\n',
                                ),
                              ),
                              text: v.pipe(
                                v.string(),
                                v.description('The text describing the emoji set.\n'),
                              ),
                            }),
                          ),
                          v.description('Object describing a emoji set.\n'),
                        ),
                      ),
                      v.description(
                        'Array of dictionaries where each dictionary describes an emoji set\nsupported by this version of the Zulip server.\n\nOnly relevant to clients with configuration UI for choosing an emoji set;\nthe currently selected emoji set is available in the `emojiset` key.\n\nSee [PATCH /settings](/api/update-settings) for details on\nthe meaning of this setting.\n',
                      ),
                    ),
                    send_private_typing_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether [typing notifications](/help/typing-notifications) be sent when composing\ndirect messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
                      ),
                    ),
                    send_stream_typing_notifications: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether [typing notifications](/help/typing-notifications) be sent when composing\nchannel messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
                      ),
                    ),
                    send_read_receipts: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether other users are allowed to see whether you've\nread messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n",
                      ),
                    ),
                    allow_private_data_export: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether organization administrators are allowed to\nexport your private data.\n\n**Changes**: New in Zulip 10.0 (feature level 293).\n',
                      ),
                    ),
                    email_address_visibility: EmailAddressVisibilitySchema,
                    web_navigate_to_sent_message: v.pipe(
                      v.boolean(),
                      v.description(
                        "Web/desktop app setting for whether the user's view should\nautomatically go to the conversation where they sent a message.\n\n**Changes**: New in Zulip 9.0 (feature level 268). Previously,\nthis behavior was not configurable.\n",
                      ),
                    ),
                    web_right_click_opens_message_actions_menu: v.pipe(
                      v.boolean(),
                      v.description(
                        "Web/desktop app setting for whether right-clicking on a message\nopens the message actions menu instead of the browser's context menu.\n\n**Changes**: New in Zulip 14.0 (feature level 526).\n",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Present if `realm_user_settings_defaults` is present in `fetch_event_types`.\n\nA dictionary containing the default values of settings for new users.\n\n**Changes**: New in Zulip 5.0 (feature level 95).\n',
                ),
              ),
              realm_users: v.pipe(
                v.array(UserSchema),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nA array of dictionaries where each entry describes a user\nwhose account has not been deactivated. Note that unlike\nthe usual User dictionary, this does not contain the `is_active`\nkey, as all the users present in this array have active accounts.\n\nIf the current user is a guest whose access to users is limited by a\n`can_access_all_users_group` policy, and the event queue was registered\nwith the `user_list_incomplete` client capability, then users that the\ncurrent user cannot access will not be included in this array. If the\ncurrent user\'s access to a user is restricted but the client lacks this\ncapability, then that inaccessible user will appear in the users array as\nan "Unknown user" object with the usual format but placeholder data whose\nonly variable content is the user ID.\n\nSee also `cross_realm_bots` and `realm_non_active_users`.\n\n**Changes**: Before Zulip 8.0 (feature level 232), the\n`user_list_incomplete` client capability did not exist, and so all\nclients whose access to a new user was prevented by\n`can_access_all_users_group` policy would receive a fake "Unknown\nuser" event for such users.\n',
                ),
              ),
              realm_non_active_users: v.pipe(
                v.array(UserSchema),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nA array of dictionaries where each entry describes a user\nwhose account has been deactivated. Note that unlike\nthe usual User dictionary this does not contain the `is_active`\nkey as all the users present in this array have deactivated\naccounts.\n',
                ),
              ),
              avatar_source: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nThe avatar data source type for the current user. Valid values are:\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n- "U" = Uploaded by user\n\n**Changes**: The "J" value is new in Zulip 12.0 (feature level 466).\nThe avatar data source type for the current user.\n',
                ),
              ),
              avatar_url_medium: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm_user` is present in `fetch_event_types`.\n\nThe avatar URL for the current user at 500x500 resolution, appropriate\nfor use in settings UI showing the user's avatar.\n",
                ),
              ),
              avatar_url: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nThe URL of the avatar for the current user at 100x100\nresolution. See also `avatar_url_medium`.\n',
                ),
              ),
              can_create_streams: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to create at least one type\nof channel with the organization's [channel creation\npolicy](/help/configure-who-can-create-channels). Its value will\nalways equal `can_create_public_streams || can_create_private_streams`.\n\n**Changes**: Deprecated in Zulip 5.0 (feature level 102), when\nthe new `create_private_stream_policy` and\n`create_public_stream_policy` properties introduced the\npossibility that a user could only create one type of channel.\n\nThis field will be removed in a future release.\n",
                ),
                v.metadata({ deprecated: true }),
              ),
              can_create_public_streams: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to create public channels with\nthe organization's [channel creation policy](/help/configure-who-can-create-channels).\n\n**Changes**: New in Zulip 5.0 (feature level 102). In older\nversions, the deprecated `can_create_streams` property should be\nused to determine whether the user can create public channels.\n",
                ),
              ),
              can_create_private_streams: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to create private channels with\nthe organization's [channel creation policy](/help/configure-who-can-create-channels).\n\n**Changes**: New in Zulip 5.0 (feature level 102). In older\nversions, the deprecated `can_create_streams` property should be\nused to determine whether the user can create private channels.\n",
                ),
              ),
              can_create_web_public_streams: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to create public channels with\nthe organization's [channel creation policy](/help/configure-who-can-create-channels).\n\nNote that this will be false if the Zulip server does not have the\n`WEB_PUBLIC_STREAMS_ENABLED` setting enabled or if the organization has\nnot enabled the `enable_spectator_access` realm setting.\n\n**Changes**: New in Zulip 5.0 (feature level 103).\n",
                ),
              ),
              can_subscribe_other_users: v.pipe(
                v.boolean(),
                v.description(
                  "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to subscribe other users to channels with\nthe organization's [channels policy](/help/configure-who-can-invite-to-channels).\n",
                ),
              ),
              can_invite_others_to_realm: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user [is allowed to invite others][who-can-send-invitations]\nto the organization.\n\n**Changes**: New in Zulip 4.0 (feature level 51).\n\n[who-can-send-invitations]: /help/restrict-account-creation#change-who-can-send-invitations\n',
                ),
              ),
              is_admin: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is at least an [organization administrator](/api/roles-and-permissions).\n',
                ),
              ),
              is_owner: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is an [organization owner](/api/roles-and-permissions).\n\n**Changes**: New in Zulip 3.0 (feature level 11).\n',
                ),
              ),
              is_moderator: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is at least an [organization moderator](/api/roles-and-permissions).\n\n**Changes**: Prior to Zulip 11.0 (feature level 380), this was only true\nfor users whose role was exactly the moderator role.\n\nNew in Zulip 4.0 (feature level 60).\n',
                ),
              ),
              is_guest: v.pipe(
                v.boolean(),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is a [guest user](/api/roles-and-permissions).\n',
                ),
              ),
              user_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nThe unique ID for the current user.\n',
                ),
              ),
              email: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm_user` is present in `fetch_event_types`.\n\nThe Zulip API email address for the current user. See also\n`delivery_email`; these may be the same or different depending\non the user's `email_address_visibility` policy.\n",
                ),
              ),
              delivery_email: v.pipe(
                v.string(),
                v.description(
                  "Present if `realm_user` is present in `fetch_event_types`.\n\nThe user's email address, appropriate for UI for changing\nthe user's email address. See also `email`.\n",
                ),
              ),
              full_name: v.pipe(
                v.string(),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nThe full name of the current user.\n',
                ),
              ),
              cross_realm_bots: v.pipe(
                v.array(
                  v.intersect([
                    UserBaseSchema,
                    v.partial(
                      v.strictObject({
                        user_id: v.any(),
                        delivery_email: v.any(),
                        email: v.any(),
                        full_name: v.any(),
                        date_joined: v.any(),
                        is_active: v.any(),
                        is_owner: v.any(),
                        is_admin: v.any(),
                        is_guest: v.any(),
                        is_bot: v.any(),
                        is_system_bot: v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the user is a system bot. System bots are special\nbot user accounts that are managed by the system, rather than\nthe organization's administrators.\n\n**Changes**: This field was called `is_cross_realm_bot`\nbefore Zulip 5.0 (feature level 83).\n",
                          ),
                        ),
                        bot_type: v.nullable(v.any()),
                        bot_owner_id: v.nullable(v.any()),
                        role: v.any(),
                        timezone: v.any(),
                        avatar_url: v.nullable(v.any()),
                        avatar_version: v.any(),
                        is_imported_stub: v.any(),
                      }),
                    ),
                  ]),
                ),
                v.description(
                  'Present if `realm_user` is present in `fetch_event_types`.\n\nArray of dictionaries where each dictionary contains details of\na single cross realm bot. Cross-realm bots are special system bot accounts\nlike Notification Bot.\n\nMost clients will want to combine this with `realm_users` in many\ncontexts.\n',
                ),
              ),
              server_report_message_types: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      key: v.pipe(
                        v.string(),
                        v.description('The unique ID for the report message type.\n'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description(
                          "The user-facing string for the report message type, to be\ndisplayed in the report message UI, in the user's language.\nNote that the actual report will use the name for this type\nin the organization's default language.\n",
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nA list of objects where each object describes a supported\nreport type for the [message report](/help/report-a-message)\nfeature.\n\n**Changes**: New in Zulip 12.0 (feature level 435).\n',
                ),
              ),
              server_supported_permission_settings: v.pipe(
                v.partial(
                  v.strictObject({
                    realm: v.pipe(
                      v.record(v.string(), GroupPermissionSettingSchema),
                      v.description('Configuration for realm level group permission settings.\n'),
                    ),
                    stream: v.pipe(
                      v.record(v.string(), GroupPermissionSettingSchema),
                      v.description('Configuration for channel level group permission settings.\n'),
                    ),
                    group: v.pipe(
                      v.record(v.string(), GroupPermissionSettingSchema),
                      v.description('Configuration for group level group permission settings.\n'),
                    ),
                  }),
                ),
                v.description(
                  'Present if `realm` is present in `fetch_event_types`.\n\nMetadata detailing the valid values for permission settings that\nuse [group-setting values](/api/group-setting-values). Clients\nshould use these data as explained in the\n[main documentation](/api/group-setting-values#permitted-values)\nto determine what values to present as possible values for these\nsettings in UI components.\n\n**Changes**: Before Zulip 10.0 (feature level 326), this part of\nthe response had a documented-as-unstable format not suitable\nfor general client use, and should be ignored.\n\nNew in Zulip 8.0 (feature level 221).\n',
                ),
              ),
              max_bulk_subscription_messages: v.pipe(
                v.number(),
                v.description(
                  'The maximum number of affected users for which the server will respect the\n[`send_new_subscription_messages` parameter][new-subs], when subscribing\nusers to a channel, and the [`send_messages_to_removed_subscribers`\nparameter][removed-subs], when unsubscribing users from a channel.\n\n**Changes**: Prior to Zulip 13.0 (feature level 515), this field\nwas named `max_bulk_new_subscription_messages` as it only applied when\nsubscribing users to a channel.\n\nNew in Zulip 11.0 (feature level 397).\n\n[new-subs]: /api/subscribe#parameter-send_new_subscription_messages\n[removed-subs]: /api/unsubscribe#parameter-send_messages_to_removed_subscribers\n',
                ),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                last_event_id: -1,
                msg: '',
                queue_id: 'fb67bf8a-c031-47cc-84cf-ed80accacda8',
                idle_queue_timeout_secs: 600,
                realm_emoji: {
                  '1': {
                    author_id: 5,
                    deactivated: false,
                    id: '1',
                    name: 'green_tick',
                    source_url: '/user_avatars/1/emoji/images/1.png',
                  },
                  '2': {
                    author_id: 3,
                    deactivated: false,
                    id: '2',
                    name: 'animated_img',
                    source_url: '/user_avatars/1/emoji/images/animated_img.gif',
                    still_url: '/user_avatars/1/emoji/images/still/animated_img.png',
                  },
                },
                result: 'success',
                zulip_feature_level: 2,
                zulip_version: '5.0-dev-1650-gc3fd37755f',
                zulip_merge_base: '5.0-dev-1646-gea6b21cd8c',
              },
            ],
          }),
        ),
      ]),
    ),
  getServerSettings: oc
    .route({
      method: 'GET',
      path: '/server_settings',
      tags: ['server_and_organizations'],
      summary: 'Get server settings',
      description:
        "Fetch global settings for a Zulip server.\n\n**Note:** this endpoint does not require any authentication at all, and you can use it to check:\n\n- If this is a Zulip server, and if so, what version of Zulip it's running.\n- What a Zulip client (e.g. a mobile app or\n  [zulip-terminal](https://github.com/zulip/zulip-terminal/)) needs to\n  know in order to display a login prompt for the server (e.g. what\n  authentication methods are available).\n",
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
              authentication_methods: v.pipe(
                v.partial(
                  v.strictObject({
                    password: v.pipe(
                      v.boolean(),
                      v.description('Whether the user can authenticate using password.\n'),
                    ),
                    dev: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user can authenticate using development API key.\n',
                      ),
                    ),
                    email: v.pipe(
                      v.boolean(),
                      v.description('Whether the user can authenticate using email.\n'),
                    ),
                    ldap: v.pipe(
                      v.boolean(),
                      v.description('Whether the user can authenticate using LDAP.\n'),
                    ),
                    remoteuser: v.pipe(
                      v.boolean(),
                      v.description('Whether the user can authenticate using REMOTE_USER.\n'),
                    ),
                    github: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user can authenticate using their GitHub account.\n',
                      ),
                    ),
                    azuread: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user can authenticate using their Microsoft Entra ID account.\n',
                      ),
                    ),
                    gitlab: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user can authenticate using their GitLab account.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n',
                      ),
                    ),
                    apple: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user can authenticate using their Apple account.\n',
                      ),
                    ),
                    google: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user can authenticate using their Google account.\n',
                      ),
                    ),
                    saml: v.pipe(
                      v.boolean(),
                      v.description('Whether the user can authenticate using SAML.\n'),
                    ),
                    'openid connect': v.pipe(
                      v.boolean(),
                      v.description('Whether the user can authenticate using OpenID Connect.\n'),
                    ),
                    discord: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user can authenticate using their Discord account.\n\n**Changes**: New in Zulip 12.0 (feature level 488).\n',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Each key-value pair in the object indicates whether the authentication\nmethod is enabled on this server.\n\n**Changes**: Deprecated in Zulip 2.1.0, in favor of the more expressive\n`external_authentication_methods`.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              external_authentication_methods: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      name: v.pipe(
                        v.string(),
                        v.description(
                          'A unique, table, machine-readable name for the authentication method,\nintended to be used by clients with special behavior for specific\nauthentication methods to correctly identify the method.\n',
                        ),
                      ),
                      display_name: v.pipe(
                        v.string(),
                        v.description(
                          'Display name of the authentication method, to be used in all buttons\nfor the authentication method.\n',
                        ),
                      ),
                      display_icon: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "URL for an image to be displayed as an icon in all buttons for\nthe external authentication method. This URL should be resolved\nrelative to the server's base URL.\n\nWhen `null`, no icon should be displayed.\n",
                        ),
                      ),
                      login_url: v.pipe(
                        v.string(),
                        v.description(
                          'URL to be used to initiate authentication using this method.\n',
                        ),
                      ),
                      signup_url: v.pipe(
                        v.string(),
                        v.description(
                          'URL to be used to initiate account registration using this method.\n',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'A list of dictionaries describing the available external\nauthentication methods (E.g. Google, GitHub, or SAML)\nenabled for this organization.\n\nThe list is sorted in the order in which these\nauthentication methods should be displayed.\n\n**Changes**: New in Zulip 2.1.0.\n',
                ),
              ),
              zulip_feature_level: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'An integer indicating what features are\navailable on the server. The feature level increases monotonically;\na value of N means the server supports all API features introduced\nbefore feature level N. This is designed to provide a simple way\nfor client apps to decide whether the server supports a given\nfeature or API change. See the [changelog](/api/changelog) for\ndetails on what each feature level means.\n\n**Changes**: New in Zulip 3.0 (feature level 1). We recommend using an\nimplied value of 0 for Zulip servers that do not send this field.\n',
                ),
              ),
              zulip_version: v.pipe(
                v.string(),
                v.description(
                  "The server's version number. This is often a release version number,\nlike `2.1.7`. But for a server running a [version from Git][git-release],\nit will be a Git reference to the commit, like `5.0-dev-1650-gc3fd37755f`.\n\n[git-release]: https://zulip.readthedocs.io/en/latest/overview/release-lifecycle.html#git-versions\n",
                ),
              ),
              zulip_merge_base: v.pipe(
                v.string(),
                v.description(
                  'The `git merge-base` between `zulip_version` and official branches\nin the public\n[Zulip server and web app repository](https://github.com/zulip/zulip),\nin the same format as `zulip_version`. This will equal\n`zulip_version` if the server is not running a fork of the Zulip server.\n\nThis will be `""` if unavailable.\n\n**Changes**: New in Zulip 5.0 (feature level 88).\n',
                ),
              ),
              push_notifications_enabled: v.pipe(
                v.boolean(),
                v.description('Whether mobile/push notifications are configured.\n'),
              ),
              is_incompatible: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Zulip client that has sent a request to this endpoint is\ndeemed incompatible with the server.\n',
                ),
              ),
              email_auth_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Setting for allowing users authenticate with an email-password\ncombination.\n',
                ),
              ),
              require_email_format_usernames: v.pipe(
                v.boolean(),
                v.description(
                  'Whether all valid usernames for authentication to this\norganization will be email addresses. This is important\nfor clients to know whether to do client side validation\nof email address format in a login prompt.\n\nThis value will be false if the server has [LDAP\nauthentication][ldap-auth] enabled with a username and\npassword combination.\n\n[ldap-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#ldap-including-active-directory\n',
                ),
              ),
              realm_uri: v.pipe(
                v.string(),
                v.description(
                  'The organization\'s canonical URL. Alias of `realm_url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 257). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              realm_url: v.pipe(
                v.string(),
                v.description(
                  "The organization's canonical URL.\n\n**Changes**: New in Zulip 9.0 (feature level 257), replacing the\ndeprecated `realm_uri`.\n",
                ),
              ),
              realm_name: v.pipe(
                v.string(),
                v.description("The organization's name (for display purposes).\n"),
              ),
              realm_icon: v.pipe(
                v.string(),
                v.description(
                  "The URL for the organization's logo formatted as a square image,\nused for identifying the organization in small locations in the\nmobile and desktop apps.\n",
                ),
              ),
              realm_description: v.pipe(
                v.string(),
                v.description(
                  'HTML description of the organization, as configured by the [organization\nprofile](/help/create-your-organization-profile).\n',
                ),
              ),
              realm_web_public_access_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the organization has enabled the creation of\n[web-public channels](/help/public-access-option) and\nat least one web-public channel on the server currently\nexists. Clients that support viewing content\nin web-public channels without an account can\nuse this to determine whether to offer that\nfeature on the login page for an organization.\n\n**Changes**: New in Zulip 5.0 (feature level 116).\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                authentication_methods: {
                  password: true,
                  dev: true,
                  email: true,
                  ldap: false,
                  remoteuser: false,
                  github: true,
                  azuread: false,
                  google: true,
                  saml: true,
                },
                zulip_version: '5.0-dev-1650-gc3fd37755f',
                zulip_merge_base: '5.0-dev-1646-gea6b21cd8c',
                push_notifications_enabled: false,
                msg: '',
                is_incompatible: false,
                email_auth_enabled: true,
                require_email_format_usernames: true,
                realm_uri: 'http://localhost:9991',
                realm_url: 'http://localhost:9991',
                realm_name: 'Zulip Dev',
                realm_icon:
                  'https://secure.gravatar.com/avatar/62429d594b6ffc712f54aee976a18b44?d=identicon',
                realm_description:
                  "<p>The Zulip development environment default organization.  It's great for testing!</p>",
                realm_web_public_access_enabled: false,
                result: 'success',
                external_authentication_methods: [
                  {
                    name: 'saml:idp_name',
                    display_name: 'SAML',
                    display_icon: null,
                    login_url: '/accounts/login/social/saml/idp_name',
                    signup_url: '/accounts/register/social/saml/idp_name',
                  },
                  {
                    name: 'google',
                    display_name: 'Google',
                    display_icon: '/static/images/authentication_backends/googl_e-icon.png',
                    login_url: '/accounts/login/social/google',
                    signup_url: '/accounts/register/social/google',
                  },
                  {
                    name: 'github',
                    display_name: 'GitHub',
                    display_icon: '/static/images/authentication_backends/github-icon.png',
                    login_url: '/accounts/login/social/github',
                    signup_url: '/accounts/register/social/github',
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  patchSettings: oc
    .route({
      method: 'PATCH',
      path: '/settings',
      tags: ['users'],
      summary: 'Update settings',
      description:
        'This endpoint is used to edit the current user\'s settings.\n\nWhen invoked by a realm admin, it supports bulk updates to\nsettings for specified users or members of user groups using\nthe `target_users` parameter.\n\n**Changes**: Removed `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nPrior to Zulip 5.0 (feature level 80), this endpoint only\nsupported the `full_name`, `email`, `old_password`, and\n`new_password` parameters. Notification settings were\nmanaged by `PATCH /settings/notifications`, and all other\nsettings by `PATCH /settings/display`.\n\nThe feature level 80 migration to merge these endpoints did not\nchange how request parameters are encoded. However, it did change\nthe handling of any invalid parameters present in a request\n(see feature level 78 change below).\n\nAs of feature level 80, the `PATCH /settings/display` and\n`PATCH /settings/notifications` endpoints are deprecated aliases\nfor this endpoint for backwards-compatibility, and will be removed\nonce clients have migrated to use this endpoint.\n\nPrior to Zulip 5.0 (feature level 78), this endpoint indicated\nwhich parameters it had processed by including in the response\nobject `"key": value` entries for values successfully changed by\nthe request. That was replaced by the more ergonomic\n[`ignored_parameters_unsupported`][ignored-parameters] array.\n\nThe `PATCH /settings/notifications` and `PATCH /settings/display`\nendpoints also had this behavior of indicating processed parameters\nbefore they became aliases of this endpoint in Zulip 5.0 (see\nfeature level 80 change above).\n\nBefore feature level 78, request parameters that were not supported\n(or were unchanged) were silently ignored.\n\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n',
      successDescription: 'Success.',
    })
    .output(IgnoredParametersSuccessSchema),
  getStreamsStreamIdMembers: oc
    .route({
      method: 'GET',
      path: '/streams/{stream_id}/members',
      tags: ['channels'],
      summary: 'Get channel subscribers',
      description:
        'Get all users subscribed to a channel.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n',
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
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              subscribers: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'A list containing the IDs of all active users who are subscribed\nto the channel.\n',
                ),
              ),
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '', subscribers: [11, 26] }] }),
        ),
      ]),
    ),
  getStreams: oc
    .route({
      method: 'GET',
      path: '/streams',
      tags: ['channels'],
      summary: 'Get all channels',
      description: 'Get all channels that the user [has access to](/help/channel-permissions).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        include_public: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        include_web_public: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_subscribed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        exclude_archived: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        include_all_active: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_all: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_default: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_owner_subscribed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_can_access_content: v.optional(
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
              streams: v.pipe(
                v.array(
                  v.intersect([
                    BasicChannelBaseSchema,
                    v.strictObject({
                      stream_id: v.any(),
                      name: v.any(),
                      is_archived: v.any(),
                      description: v.any(),
                      date_created: v.any(),
                      creator_id: v.nullable(v.any()),
                      invite_only: v.any(),
                      rendered_description: v.any(),
                      is_web_public: v.any(),
                      stream_post_policy: v.any(),
                      message_retention_days: v.nullable(v.any()),
                      default_push_notifications: v.any(),
                      history_public_to_subscribers: v.any(),
                      topics_policy: v.optional(v.any()),
                      first_message_id: v.nullable(v.any()),
                      folder_id: v.nullable(v.any()),
                      is_recently_active: v.any(),
                      is_announcement_only: v.any(),
                      can_add_subscribers_group: v.optional(v.any()),
                      can_remove_subscribers_group: v.any(),
                      can_administer_channel_group: v.optional(v.any()),
                      can_delete_any_message_group: v.optional(v.any()),
                      can_delete_own_message_group: v.optional(v.any()),
                      can_move_messages_out_of_channel_group: v.optional(v.any()),
                      can_move_messages_within_channel_group: v.optional(v.any()),
                      can_send_message_group: v.optional(v.any()),
                      can_resolve_topics_group: v.optional(v.any()),
                      can_subscribe_group: v.any(),
                      can_create_topic_group: v.optional(v.any()),
                      subscriber_count: v.any(),
                      stream_weekly_traffic: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously,\nthis statistic was available only in subscription objects.\n',
                        ),
                      ),
                      is_default: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Only present when [`include_default`][include_default]\nparameter is `true`.\n\nWhether the given channel is a\n[default channel](/help/set-default-channels-for-new-users).\n\n[include_default]: /api/get-streams#parameter-include_default\n',
                          ),
                        ),
                      ),
                    }),
                  ]),
                ),
                v.description(
                  'A list of channel objects with details on the requested channels.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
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
          }),
        ),
      ]),
    ),
  getStreamsStreamId: oc
    .route({
      method: 'GET',
      path: '/streams/{stream_id}',
      tags: ['channels'],
      summary: 'Get a channel by ID',
      description:
        'Fetch details for the channel with the ID `stream_id`.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n\nNew in Zulip 6.0 (feature level 132).\n',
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
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              stream: BasicChannelSchema,
            }),
          ),
          v.metadata({
            examples: [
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
          }),
        ),
      ]),
    ),
  deleteStreamsStreamId: oc
    .route({
      method: 'DELETE',
      path: '/streams/{stream_id}',
      tags: ['channels'],
      summary: 'Archive a channel',
      description: '[Archive the channel](/help/archive-a-channel) with the ID `stream_id`.\n',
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
    .output(JsonSuccessSchema),
  patchStreamsStreamId: oc
    .route({
      method: 'PATCH',
      path: '/streams/{stream_id}',
      tags: ['channels'],
      summary: 'Update a channel',
      description:
        "Configure the channel with the ID `stream_id`. This endpoint supports\nan organization administrator editing any property of a channel,\nincluding:\n\n- Channel [name](/help/rename-a-channel) and [description](/help/change-the-channel-description)\n- Channel [permissions](/help/channel-permissions), including\n  [privacy](/help/change-the-privacy-of-a-channel) and [who can\n  send](/help/channel-posting-policy).\n\nNote that an organization administrator's ability to change a\n[private channel's permissions](/help/channel-permissions#private-channels)\ndepends on them being subscribed to the channel.\n\n**Changes**: Before Zulip 10.0 (feature level 362), channel privacy could not be\nedited for archived channels.\n\nRemoved `stream_post_policy` and `is_announcement_only`\nparameters in Zulip 10.0 (feature level 333), as permission to post\nin the channel is now controlled by `can_send_message_group`.\n",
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
    .output(JsonSuccessSchema),
  getStreamsStreamIdEmailAddress: oc
    .route({
      method: 'GET',
      path: '/streams/{stream_id}/email_address',
      tags: ['channels'],
      summary: "Get channel's email address",
      description:
        "Get email address of a channel.\n\nNote that only users with permission to post messages in the channel\ncan access the channel's email address.\n\n**Changes**: Prior to Zulip 12.0 (feature level 448), users without\npermission to post messages in the channel could access the channel's email\nif they had metadata access.\n\nNew in Zulip 8.0 (feature level 226).\n",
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
        sender_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
              email: v.pipe(v.string(), v.description('Email address of the channel.\n')),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                email: 'test.af64447e9e39374841063747ade8e6b0.show-sender@testserver',
              },
            ],
          }),
        ),
      ]),
    ),
  postStreamsStreamIdDeleteTopic: oc
    .route({
      method: 'POST',
      path: '/streams/{stream_id}/delete_topic',
      tags: ['channels'],
      summary: 'Delete a topic',
      description:
        'Delete all messages in a topic.\n\nTopics are a field on messages (not an independent data structure), so\ndeleting all the messages in the topic deletes the topic from Zulip.\n\nBecause this endpoint deletes messages in batches, it is possible for\nthe request to time out after only deleting some messages in the topic.\nWhen this happens, the `complete` boolean field in the success response\nwill be `false`. Clients should repeat the request when handling such a\nresponse. If all messages in the topic were deleted, then the success\nresponse will return `"complete": true`.\n\n**Changes**: Before Zulip 9.0 (feature level 256), the server never sent\n[`stream` op: `update`](/api/get-events#stream-update) events with an\nupdated `first_message_id` for a channel when the oldest message that\nhad been sent to it changed.\n\nBefore Zulip 8.0 (feature level 211), if the server\'s\nprocessing was interrupted by a timeout, but some messages in the topic\nwere deleted, then it would return `"result": "partially_completed"`,\nalong with a `code` field for an error string, in the success response\nto indicate that there was a timeout and that the client should repeat\nthe request.\n\nAs of Zulip 6.0 (feature level 154), instead of returning an error\nresponse when a request times out after successfully deleting some of\nthe messages in the topic, a success response is returned with\n`"result": "partially_completed"` to indicate that some messages were\ndeleted.\n\nBefore Zulip 6.0 (feature level 147), this request did a single atomic\noperation, which could time out for very large topics. As of this\nfeature level, messages are deleted in batches, starting with the newest\nmessages, so that progress is made even if the request times out and\nreturns an error.\n',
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
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            ignored_parameters_unsupported: v.optional(v.any()),
            complete: v.pipe(
              v.boolean(),
              v.description(
                'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
              ),
            ),
          }),
          v.metadata({ examples: [{ msg: '', result: 'success', complete: true }] }),
        ),
      ]),
    ),
  postTyping: oc
    .route({
      method: 'POST',
      path: '/typing',
      tags: ['users'],
      summary: 'Set "typing" status',
      description:
        'Notify other users whether the current user is\n[typing a message][help-typing].\n\nClients implementing Zulip\'s typing notifications\nprotocol should work as follows:\n\n- Send a request to this endpoint with `"op": "start"` when a user\n  starts composing a message.\n- While the user continues to actively type or otherwise interact with\n  the compose UI (e.g. interacting with the compose box emoji picker),\n  send regular `"op": "start"` requests to this endpoint, using\n  `server_typing_started_wait_period_milliseconds` in the\n  [`POST /register`][api-register] response as the time interval\n  between each request.\n- Send a request to this endpoint with `"op": "stop"` when a user\n  has stopped using the compose UI for the time period indicated by\n  `server_typing_stopped_wait_period_milliseconds` in the\n  [`POST /register`][api-register] response or when a user\n  cancels the compose action (if it had previously sent a "start"\n  notification for that compose action).\n- Start displaying a visual typing indicator for a given conversation\n  when a [`typing op:start`][start-typing] event is received\n  from the server.\n- Continue displaying a visual typing indicator for the conversation\n  until a [`typing op:stop`][stop-typing] event is received\n  from the server or the time period indicated by\n  `server_typing_started_expiry_period_milliseconds` in the\n  [`POST /register`][api-register] response has passed without\n  a new `typing "op": "start"` event for the conversation.\n\nThis protocol is designed to allow the server-side typing notifications\nimplementation to be stateless while being resilient as network failures\nwill not result in a user being incorrectly displayed as perpetually\ntyping.\n\nSee the subsystems documentation on [typing indicators][typing-protocol-docs]\nfor additional design details on Zulip\'s typing notifications protocol.\n\n**Changes**: Clients shouldn\'t care about the APIs prior to Zulip 8.0 (feature level 215)\nfor channel typing notifications, as no client actually implemented\nthe previous API for those.\n\nSupport for displaying channel typing notifications was new\nin Zulip 4.0 (feature level 58). Clients should indicate they support\nprocessing channel typing notifications via the `stream_typing_notifications`\nvalue in the `client_capabilities` parameter of the\n[`POST /register`][client-capabilities] endpoint.\n\n[help-typing]: /help/typing-notifications\n[api-register]: /api/register-queue\n[start-typing]: /api/get-events#typing-start\n[stop-typing]: /api/get-events#typing-stop\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n[typing-protocol-docs]: https://zulip.readthedocs.io/en/latest/subsystems/typing-indicators.html\n',
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  postMessagesMessageIdTyping: oc
    .route({
      method: 'POST',
      path: '/messages/{message_id}/typing',
      tags: ['users'],
      summary: 'Set "typing" status for message editing',
      description:
        'Notify other users whether the current user is editing a message.\n\nTyping notifications for editing messages follow the same protocol as\n[set-typing-status](/api/set-typing-status), see that endpoint for\ndetails.\n\n**Changes**: Before Zulip 10.0 (feature level 361), the endpoint was\nnamed `/message_edit_typing` with `message_id` a required parameter in\nthe request body. Clients are recommended to start using sending these\ntyping notifications starting from this feature level.\n\nNew in Zulip 10.0 (feature level 351). Previously, typing notifications were\nnot available when editing messages.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  postChannelsCreate: oc
    .route({
      method: 'POST',
      path: '/channels/create',
      tags: ['channels'],
      summary: 'Create a channel',
      description:
        'Create a new [channel](/help/create-channels), and optionally subscribe\nusers to the newly created channel.\n\nThe initial [channel settings](/api/update-stream) will be determined\nby the optional parameters, like `invite_only`, detailed below.\n\n**Changes**: New in Zulip 11.0 (feature level 417). Previously, this was\nonly possible via the [`POST /api/subscribe`](/api/subscribe) endpoint,\nwhich handles both channel subscription and creation.\n',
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
              ignored_parameters_unsupported: v.any(),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID of the newly created channel.'),
              ),
            }),
          ),
        ]),
        v.metadata({ examples: [{ result: 'success', msg: '', id: 50 }] }),
      ),
    ),
  postUserGroupsCreate: oc
    .route({
      method: 'POST',
      path: '/user_groups/create',
      tags: ['users'],
      summary: 'Create a user group',
      description:
        'Create a new [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n',
      successDescription:
        'A success response containing the unique ID of the user group.\nThis field provides a straightforward way to reference the\nnewly created user group.\n\n**Changes**: New in Zulip 10.0 (feature level 317).\n',
    })
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            ignored_parameters_unsupported: v.optional(v.any()),
            group_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The unique ID of the created user group.\n'),
            ),
          }),
          v.metadata({ examples: [{ msg: '', result: 'success', group_id: 123 }] }),
        ),
      ]),
    ),
  getUserGroupsUserGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/user_groups/{user_group_id}/members',
      tags: ['users'],
      summary: 'Get user group members',
      description:
        'Get the members of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nNew in Zulip 6.0 (feature level 127).\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        direct_member_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
                v.array(v.pipe(v.number(), v.integer())),
                v.description('A list containing the user IDs of members of the user group.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', members: [10, 12] }] }),
        ),
      ]),
    ),
  postUserGroupsUserGroupIdMembers: oc
    .route({
      method: 'POST',
      path: '/user_groups/{user_group_id}/members',
      tags: ['users'],
      summary: 'Update user group members',
      description:
        'Update the members of a [user group](/help/user-groups). The\nuser IDs must correspond to non-deactivated users.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 11.0 (feature level 391), members\ncould not be added or removed from a deactivated group.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), group memberships of\ndeactivated users were visible to the API and could be edited via this endpoint.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  patchUserGroupsUserGroupId: oc
    .route({
      method: 'PATCH',
      path: '/user_groups/{user_group_id}',
      tags: ['users'],
      summary: 'Update a user group',
      description:
        'Update the name, description or any of the permission settings\nof a [user group](/help/user-groups).\n\nThis endpoint is also used to reactivate a user group.\n\nNote that while permissions settings of deactivated groups can\nbe edited by this API endpoint, and those permissions settings\ndo affect the ability to modify the deactivated group and its\nmembership, the deactivated group itself cannot be mentioned\nor used in the value of any permission without first being reactivated.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nStarting with Zulip 11.0 (feature level 386), this\nendpoint can be used to reactivate a user group.\n\nPrior to Zulip 10.0 (feature level 340), only the name field\nof deactivated groups could be modified.\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getUserGroups: oc
    .route({
      method: 'GET',
      path: '/user_groups',
      tags: ['users'],
      summary: 'Get user groups',
      description:
        'Fetches all of the user groups in the organization.\n\n!!! warn ""\n\n    **Note**: This endpoint is not available to\n    [guest users](/help/user-roles).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n',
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
              user_groups: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      description: v.pipe(
                        v.string(),
                        v.description('The human-readable description of the user group.\n'),
                      ),
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description("The user group's integer ID.\n"),
                      ),
                      date_created: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                        ),
                      ),
                      creator_id: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                        ),
                      ),
                      members: v.pipe(
                        v.array(v.pipe(v.number(), v.integer())),
                        v.description(
                          "The integer user IDs of the user group's members, which\nare guaranteed to be non-deactivated users in the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n",
                        ),
                      ),
                      direct_subgroup_ids: v.pipe(
                        v.array(v.pipe(v.number(), v.integer())),
                        v.description(
                          'The integer user group IDs of the direct subgroups.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                        ),
                      ),
                      name: v.pipe(v.string(), v.description('User group name.\n')),
                      is_system_group: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the user group is a system group which cannot be\nmodified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
                        ),
                      ),
                      can_add_members_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                      ]),
                      can_join_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                      ]),
                      can_leave_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                      ]),
                      can_manage_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                          ),
                        ),
                      ]),
                      can_mention_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                          ),
                        ),
                      ]),
                      can_remove_members_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                      ]),
                      deactivated: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('A list of `user_group` objects.\n'),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                user_groups: [
                  {
                    description: 'Owners of this organization',
                    id: 1,
                    creator_id: null,
                    date_created: null,
                    name: 'role:owners',
                    members: [1],
                    direct_subgroup_ids: [],
                    is_system_group: true,
                    can_add_members_group: 16,
                    can_join_group: 16,
                    can_leave_group: 15,
                    can_manage_group: 16,
                    can_mention_group: 11,
                    can_remove_members_group: 16,
                  },
                  {
                    description: 'Administrators of this organization, including owners',
                    id: 2,
                    creator_id: null,
                    date_created: null,
                    name: 'role:administrators',
                    members: [2],
                    direct_subgroup_ids: [1],
                    is_system_group: true,
                    can_add_members_group: 17,
                    can_join_group: 17,
                    can_leave_group: 15,
                    can_manage_group: 17,
                    can_mention_group: 12,
                    can_remove_members_group: 16,
                  },
                  {
                    description: 'Characters of Hamlet',
                    id: 3,
                    creator_id: null,
                    date_created: 1717484476,
                    name: 'hamletcharacters',
                    members: [3, 4],
                    direct_subgroup_ids: [],
                    is_system_group: false,
                    can_add_members_group: 20,
                    can_join_group: 20,
                    can_leave_group: 15,
                    can_manage_group: 20,
                    can_mention_group: 13,
                    can_remove_members_group: 16,
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  getUserGroupsUserGroupIdSubgroups: oc
    .route({
      method: 'GET',
      path: '/user_groups/{user_group_id}/subgroups',
      tags: ['users'],
      summary: 'Get subgroups of a user group',
      description:
        'Get the subgroups of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nNew in Zulip 6.0 (feature level 127).\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        direct_subgroup_only: v.optional(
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
              subgroups: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('A list containing the IDs of subgroups of the user group.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', subgroups: [2, 3] }] }),
        ),
      ]),
    ),
  postUserGroupsUserGroupIdSubgroups: oc
    .route({
      method: 'POST',
      path: '/user_groups/{user_group_id}/subgroups',
      tags: ['users'],
      summary: 'Update subgroups of a user group',
      description:
        'Update the subgroups of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 11.0 (feature level 391), subgroups\ncould not be added or removed from a deactivated group.\n\nNew in Zulip 6.0 (feature level 127).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getUserGroupsUserGroupIdMembersUserId: oc
    .route({
      method: 'GET',
      path: '/user_groups/{user_group_id}/members/{user_id}',
      tags: ['users'],
      summary: 'Get user group membership status',
      description:
        'Check whether a user is member of user group.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 12.0 (feature level 458), this endpoint\ndid not support querying group membership of bot users.\n\nPrior to Zulip 10.0 (feature level 303),\nthis would return true when passed a deactivated user\nwho was a member of the user group before being deactivated.\n\nNew in Zulip 6.0 (feature level 127).\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        direct_member_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              is_user_group_member: v.pipe(
                v.boolean(),
                v.description('Whether the user is member of user group.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', is_user_group_member: false }] }),
        ),
      ]),
    ),
  postUserGroupsUserGroupIdDeactivate: oc
    .route({
      method: 'POST',
      path: '/user_groups/{user_group_id}/deactivate',
      tags: ['users'],
      summary: 'Deactivate a user group',
      description:
        'Deactivate a user group. Deactivated user groups cannot be\nused for mentions, permissions, or any other purpose, but can\nbe reactivated or renamed.\n\nDeactivating user groups is preferable to deleting them from\nthe database, since the deactivation model allows audit logs\nof changes to sensitive group-valued permissions to be\nmaintained.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  postChannelFoldersCreate: oc
    .route({
      method: 'POST',
      path: '/channel_folders/create',
      tags: ['channels'],
      summary: 'Create a channel folder',
      description:
        'Create a new [channel folder](/help/channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
      successDescription:
        'A success response containing the unique ID of the channel folder.\nThis field provides a straightforward way to reference the\nnewly created channel folder.\n',
    })
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            ignored_parameters_unsupported: v.optional(v.any()),
            channel_folder_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The unique ID of the created channel folder.\n'),
            ),
          }),
          v.metadata({ examples: [{ msg: '', result: 'success', channel_folder_id: 12 }] }),
        ),
      ]),
    ),
  getChannelFolders: oc
    .route({
      method: 'GET',
      path: '/channel_folders',
      tags: ['channels'],
      summary: 'Get channel folders',
      description:
        "Fetches all of the [channel folders](/help/channel-folders) in the\norganization, sorted by the `order` field.\n\n**Changes**: Before Zulip 11.0 (feature level 414), the list of channel\nfolders was sorted by ID as the `order` field didn't exist.\n\nNew in Zulip 11.0 (feature level 389).\n",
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
              channel_folders: v.pipe(
                v.array(ChannelFolderSchema),
                v.description('A list of channel folder objects.\n'),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                channel_folders: [
                  {
                    description: 'Channels for frontend discussions',
                    rendered_description: '<p>Channels for frontend discussions</p>',
                    id: 1,
                    creator_id: 1,
                    date_created: 1691057093,
                    name: 'Frontend',
                    is_archived: false,
                  },
                  {
                    description: 'Channels for **backend** discussions',
                    rendered_description:
                      '<p>Channels for <strong>backend</strong> discussions</p>',
                    id: 2,
                    creator_id: 1,
                    date_created: 1791057093,
                    name: 'Backend',
                    is_archived: false,
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    ),
  patchChannelFolders: oc
    .route({
      method: 'PATCH',
      path: '/channel_folders',
      tags: ['channels'],
      summary: 'Reorder channel folders',
      description:
        "Reorder the [channel folders](/help/channel-folders) in the user's\norganization.\n\nChannel folders are displayed in Zulip UI in order; this endpoint allows\nadministrative settings UI to change the ordering of channel folders.\n\nThis endpoint is used to implement the dragging feature described in the\n[manage channel folders documentation](/help/manage-channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 414).\n",
      successDescription: 'Success.',
    })
    .output(JsonSuccessSchema),
  patchChannelFoldersChannelFolderId: oc
    .route({
      method: 'PATCH',
      path: '/channel_folders/{channel_folder_id}',
      tags: ['channels'],
      summary: 'Update a channel folder',
      description:
        'Update the name or description of a [channel folder](/help/channel-folders)\nwith the specified ID.\n\nThis endpoint is also used to archive or unarchive the specified channel\nfolder.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        channel_folder_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(JsonSuccessSchema),
  getBotsBotIdApiKey: oc
    .route({
      method: 'GET',
      path: '/bots/{bot_id}/api_key',
      tags: ['users'],
      summary: "Get a bot's API key",
      description:
        "Fetch the API key for a bot user. Only the bot's owner and\norganization administrators have access to a bot's API key.\n\n**Changes**: New in Zulip 12.0 (feature level 463).\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        bot_id: v.pipe(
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
              api_key: v.pipe(v.string(), v.description('The API key for the bot.\n')),
            }),
          ),
          v.metadata({
            examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
          }),
        ),
      ]),
    ),
  postBotsBotIdApiKeyRegenerate: oc
    .route({
      method: 'POST',
      path: '/bots/{bot_id}/api_key/regenerate',
      tags: ['users'],
      summary: "Regenerate a bot's API key",
      description:
        "Generate a new API key for a bot user. Only the bot's owner and\norganization administrators have access to a bot's API key.\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        bot_id: v.pipe(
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
              api_key: v.pipe(v.string(), v.description('The new API key for the bot.\n')),
            }),
          ),
          v.metadata({
            examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
          }),
        ),
      ]),
    ),
  postRealTime: oc.route({
    method: 'POST',
    path: '/real-time',
    tags: ['real_time_events'],
    description: '(Ignored)\n',
    successDescription: 'Success',
  }),
  postRestErrorHandling: oc.route({
    method: 'POST',
    path: '/rest-error-handling',
    tags: ['real_time_events'],
    summary: 'Error handling',
    description: 'Common error to many endpoints\n',
    successStatus: 201,
  }),
  postZulipOutgoingWebhook: oc
    .route({
      method: 'POST',
      path: '/zulip-outgoing-webhook',
      tags: ['webhooks'],
      summary: 'Outgoing webhooks',
      description:
        'Outgoing webhooks allow you to build or set up Zulip integrations which are\nnotified when certain types of messages are sent in Zulip.\n',
      successDescription: 'Success\n',
    })
    .output(
      v.pipe(
        v.partial(
          v.strictObject({
            bot_email: v.pipe(v.string(), v.description('Email of the bot user.\n')),
            bot_full_name: v.pipe(v.string(), v.description('The full name of the bot user.\n')),
            data: v.pipe(
              v.string(),
              v.description(
                'The message content, in raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format (not rendered to HTML).\n',
              ),
            ),
            trigger: v.pipe(
              v.string(),
              v.description(
                'What aspect of the message triggered the outgoing webhook notification.\nPossible values include `direct_message` and `mention`.\n\n**Changes**: In Zulip 8.0 (feature level 201), renamed the trigger\n`private_message` to `direct_message`.\n',
              ),
            ),
            token: v.pipe(
              v.string(),
              v.description(
                'A string of alphanumeric characters that can be used to authenticate the\nwebhook request (each bot user uses a fixed token). You can get the token used by a given outgoing webhook bot\nin the `zuliprc` file downloaded when creating the bot.\n',
              ),
            ),
            message: v.pipe(
              v.intersect([
                MessagesBaseSchema,
                v.partial(
                  v.strictObject({
                    avatar_url: v.nullable(v.any()),
                    client: v.any(),
                    content: v.any(),
                    content_type: v.any(),
                    display_recipient: v.any(),
                    edit_history: v.any(),
                    id: v.any(),
                    is_me_message: v.any(),
                    last_edit_timestamp: v.any(),
                    last_moved_timestamp: v.any(),
                    reactions: v.any(),
                    recipient_id: v.any(),
                    sender_email: v.any(),
                    sender_full_name: v.any(),
                    sender_id: v.any(),
                    sender_realm_str: v.any(),
                    stream_id: v.any(),
                    subject: v.any(),
                    submessages: v.any(),
                    timestamp: v.any(),
                    topic_links: v.any(),
                    type: v.any(),
                    rendered_content: v.pipe(
                      v.string(),
                      v.description(
                        "The content/body of the message rendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                      ),
                    ),
                  }),
                ),
              ]),
              v.description(
                'A dictionary containing details on the message that triggered the\noutgoing webhook, in the format used by [`GET /messages`](/api/get-messages).\n',
              ),
            ),
          }),
        ),
        v.description(
          'This is an example of the JSON payload that the Zulip server will `POST`\nto your server:\n',
        ),
        v.metadata({
          examples: [
            {
              data: '@**Outgoing webhook test** Zulip is the world’s most productive group chat!',
              trigger: 'mention',
              token: 'xvOzfurIutdRRVLzpXrIIHXJvNfaJLJ0',
              message: {
                subject: 'Verona2',
                sender_email: 'iago@zulip.com',
                timestamp: 1527876931,
                client: 'website',
                submessages: [],
                recipient_id: 20,
                topic_links: [],
                sender_full_name: 'Iago',
                avatar_url:
                  'https://secure.gravatar.com/avatar/1f4f1575bf002ae562fea8fc4b861b09?d=identicon&version=1',
                rendered_content:
                  '<p><span class="user-mention" data-user-id="25">@Outgoing webhook test</span> Zulip is the world’s most productive group chat!</p>',
                sender_id: 5,
                stream_id: 5,
                content:
                  '@**Outgoing webhook test** Zulip is the world’s most productive group chat!',
                display_recipient: 'Verona',
                type: 'stream',
                id: 112,
                is_me_message: false,
                reactions: [],
                sender_realm_str: 'zulip',
              },
              bot_email: 'outgoing-bot@localhost',
              bot_full_name: 'Outgoing webhook test',
            },
          ],
        }),
      ),
    ),
  getCallsBigbluebuttonCreate: oc
    .route({
      method: 'GET',
      path: '/calls/bigbluebutton/create',
      tags: ['channels'],
      summary: 'Create BigBlueButton video call',
      description:
        "Create a video call URL for a BigBlueButton video call.\nRequires [BigBlueButton 2.4+](/integrations/big-blue-button)\nto be configured on the Zulip server.\n\nThe acting user will be given the moderator role on the call.\n\nReturns an error if BigBlueButton isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured BigBlueButton as its video call provider.\n\nPrior to Zulip 10.0 (feature level 337), every\nuser was given the moderator role on BigBlueButton calls, via\nencoding a moderator password in the generated URLs.\n",
      successDescription: 'Success.',
    })
    .input(
      v.object({
        meeting_name: v.string(),
        voice_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              url: v.pipe(
                v.string(),
                v.description('The URL for the BigBlueButton video call.\n'),
                v.metadata({
                  examples: [
                    '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&name=%22your_meeting_name%22&checksum=%22somechecksum%22',
                  ],
                }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&checksum=%22somechecksum%22',
              },
            ],
          }),
        ),
      ]),
    ),
  postCallsNextcloudTalkCreate: oc
    .route({
      method: 'POST',
      path: '/calls/nextcloud_talk/create',
      tags: ['channels'],
      summary: 'Create Nextcloud Talk video call',
      description:
        "Create a video call URL for a Nextcloud Talk video call. Requires\n[Nextcloud Talk](/integrations/nextcloud-talk) to be configured on the\nZulip server.\n\nReturns an error if Nextcloud Talk isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Nextcloud Talk as its video call provider.\n\nNew in Zulip 12.0 (feature level 465).\n",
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
              url: v.pipe(
                v.string(),
                v.description('The URL for the Nextcloud Talk conversation.\n'),
                v.metadata({
                  examples: ['https://nextcloud.example.com/index.php/call/abc123xyz'],
                }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://nextcloud.example.com/index.php/call/abc123xyz',
              },
            ],
          }),
        ),
      ]),
    ),
  postCallsWebexCreate: oc
    .route({
      method: 'POST',
      path: '/calls/webex/create',
      tags: ['channels'],
      summary: 'Create Webex video call',
      description:
        "Create a video call URL for a Webex video call.\n\nRequires [Webex integration](/integrations/webex) to be configured\non the Zulip server.\n\nClients should confirm that the user has completed the OAuth process\nwith Webex and has a Webex token before attempting to create a video\ncall URL. See the `has_webex_token` field in the [`POST /register`\nresponse](/api/register-queue), as well as the [`has_webex_token`\nevent type](/api/get-events#has_webex_token).\n\nReturns an error if Webex isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Webex as its video call provider.\n\nNew in Zulip 12.0 (feature level 493).\n",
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
              url: v.pipe(
                v.string(),
                v.description('The URL for the Webex meeting.\n'),
                v.metadata({
                  examples: [
                    'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
                  ],
                }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
              },
            ],
          }),
        ),
      ]),
    ),
  postCallsGoogleMeetCreate: oc
    .route({
      method: 'POST',
      path: '/calls/google_meet/create',
      tags: ['channels'],
      summary: 'Create Google Meet video call',
      description:
        "Create a video call URL for a Google Meet video call.\n\nRequires the [Google Meet integration](/integrations/google-meet) to be\nconfigured on the Zulip server.\n\nClients should confirm that the user has completed the OAuth process\nwith Google and has a Google Meet token before attempting to create a\nvideo call URL. See the `has_google_meet_token` field in the [`POST\n/register` response](/api/register-queue), as well as the\n[`has_google_meet_token` event type](/api/get-events#has_google_meet_token).\n\nReturns an error if Google Meet isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Google Meet as its video call provider.\n\nNew in Zulip 13.0 (feature level 514).\n",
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
              url: v.pipe(
                v.string(),
                v.description('The URL for the Google Meet video call.\n'),
                v.metadata({ examples: ['https://meet.google.com/abc-mnop-xyz'] }),
              ),
            }),
          ),
          v.metadata({
            examples: [{ msg: '', result: 'success', url: 'https://meet.google.com/abc-mnop-xyz' }],
          }),
        ),
      ]),
    ),
  postCallsConstructorgroupsCreate: oc
    .route({
      method: 'POST',
      path: '/calls/constructorgroups/create',
      tags: ['channels'],
      summary: 'Create Constructor Groups video call',
      description:
        "Create a video call URL for a Constructor Groups video call.\nRequires [Constructor Groups](/integrations/constructor-groups)\nto be configured on the Zulip server.\n\nReturns an error if Constructor Groups isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Constructor Groups as its video call provider.\n\nNew in Zulip 12.0 (feature level 460).\n",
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
              url: v.pipe(
                v.string(),
                v.description('The URL for the Constructor Groups video call.\n'),
                v.metadata({ examples: ['https://example.constructor.app/groups/room/room-123'] }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://example.constructor.app/groups/room/room-123',
              },
            ],
          }),
        ),
      ]),
    ),
}
