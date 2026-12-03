import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CustomProfileFieldSchema,
  IgnoredParametersSuccessSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  LegacyPresenceFormatSchema,
  RealmDomainSchema,
  RealmEmojiSchema,
} from '../components'

export const postRealmEmojiEmojiName = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmEmojiEmojiName = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmEmoji = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmPresence = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmDomains = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmDomains = os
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
        v.metadata({ examples: [{ result: 'success', msg: '', new_domain: [1, 'example.com'] }] }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmDomainsDomain = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRealmDomainsDomain = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmDeactivate = os
  .route({
    method: 'POST',
    path: '/realm/deactivate',
    tags: ['server_and_organizations'],
    summary: 'Deactivate an organization',
    description:
      '[Deactivate an organization](/help/deactivate-your-organization) on the\nZulip server. Deactivating an organization immediately logs out all of\nits users and prevents them from logging in again.\n\nA deactivated organization can be reactivated via a [management\ncommand](https://zulip.readthedocs.io/en/latest/production/management-commands.html),\nunless its data has been permanently deleted (see the\n[`deletion_delay_days` parameter](/api/deactivate-realm#parameter-deletion_delay_days)\nbelow).\n\nThis endpoint is primarily useful for Zulip servers that host\n[multiple organizations](https://zulip.readthedocs.io/en/latest/production/multiple-organizations.html).\n',
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmProfileFields = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmProfileFields = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRealmProfileFields = os
  .route({
    method: 'PATCH',
    path: '/realm/profile_fields',
    tags: ['server_and_organizations'],
    summary: 'Reorder custom profile fields',
    description:
      "Reorder the custom profile fields in the user's organization.\n\nCustom profile fields are displayed in Zulip UI widgets in order; this\nendpoint allows administrative settings UI to change the field ordering.\n\nThis endpoint is used to implement the dragging feature described in the\n[custom profile fields documentation](/help/custom-profile-fields).\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmProfileFieldsFieldId = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRealmProfileFieldsFieldId = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRealmUserSettingsDefaults = os
  .route({
    method: 'PATCH',
    path: '/realm/user_settings_defaults',
    tags: ['server_and_organizations'],
    summary: 'Update realm-level defaults of user settings',
    description:
      "Change the [default values of settings][new-user-defaults] for new users\njoining the organization. Essentially all\n[personal preference settings](/api/update-settings) are supported.\n\nThis feature can be invaluable for customizing Zulip's default\nsettings for notifications or UI to be appropriate for how the\norganization is using Zulip. (Note that this only supports\npersonal preference settings, like when to send push\nnotifications or what emoji set to use, not profile or\nidentity settings that naturally should be different for each user).\n\nNote that this endpoint cannot, at present, be used to modify\nsettings for existing users in any way.\n\n**Changes**: Removed `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nNew in Zulip 5.0 (feature level 96). If any parameters sent in the\nrequest are not supported by this endpoint, an\n[`ignored_parameters_unsupported`][ignored-parameters] array will\nbe returned in the JSON success response.\n\n[new-user-defaults]: /help/configure-default-new-user-settings\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n",
    successDescription: 'Success.',
  })
  .output(IgnoredParametersSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmLinkifiers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRealmLinkifiers = os
  .route({
    method: 'PATCH',
    path: '/realm/linkifiers',
    tags: ['server_and_organizations'],
    summary: 'Reorder linkifiers',
    description:
      "Change the order that the regular expression patterns in the organization's\n[linkifiers](/help/add-a-custom-linkifier) are matched in messages and topics.\nUseful when defining linkifiers with overlapping patterns.\n\n**Changes**: New in Zulip 8.0 (feature level 202). Before this feature level,\nlinkifiers were always processed in order by ID, which meant users would\nneed to delete and recreate them to reorder the list of linkifiers.\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmFilters = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmFiltersFilterId = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRealmFiltersFilterId = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmPlaygrounds = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmPlaygroundsPlaygroundId = os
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
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmTestWelcomeBotCustomMessage = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
