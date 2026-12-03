import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const realmRouter = t.router({
  postRealmEmojiEmojiName: t.procedure
    .input(v.object({ emoji_name: v.string() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmEmojiEmojiName: t.procedure
    .input(v.object({ emoji_name: v.string() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmEmoji: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmPresence: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDomains: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmDomains: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDomainsDomain: t.procedure
    .input(v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmDomainsDomain: t.procedure
    .input(v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmDeactivate: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmProfileFields: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmProfileFields: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmProfileFields: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteRealmProfileFieldsFieldId: t.procedure
    .input(v.object({ field_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmProfileFieldsFieldId: t.procedure
    .input(v.object({ field_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmUserSettingsDefaults: t.procedure
    .output(IgnoredParametersSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmLinkifiers: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmLinkifiers: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmFilters: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmFiltersFilterId: t.procedure
    .input(v.object({ filter_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmFiltersFilterId: t.procedure
    .input(v.object({ filter_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmPlaygrounds: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmPlaygroundsPlaygroundId: t.procedure
    .input(v.object({ playground_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestWelcomeBotCustomMessage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
