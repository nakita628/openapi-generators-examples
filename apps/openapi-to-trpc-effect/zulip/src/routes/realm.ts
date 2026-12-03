import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ emoji_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmEmojiEmojiName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ emoji_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmEmoji: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              emoji: Schema.optionalKey(
                Schema.Record(Schema.String, RealmEmojiSchema).annotate({
                  description:
                    'An object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'emoji'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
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
  getRealmPresence: t.procedure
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
                    'The time when the server fetched the `presences` data included\nin the response.\n',
                }),
              ),
              presences: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Record(Schema.String, LegacyPresenceFormatSchema).annotate({
                    description:
                      "`{user_email}`: Object containing the details of a user's presence.\nThe object's key is the user's Zulip API email.\n",
                  }),
                ).annotate({
                  description:
                    'A dictionary where each entry describes the presence details\nof a user in the Zulip organization.\n',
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
                    'server_timestamp',
                    'presences',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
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
  getRealmDomains: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              domains: Schema.optionalKey(
                Schema.Array(RealmDomainSchema).annotate({
                  description:
                    'A list of objects containing details of each domain allowed\nfor user account email addresses.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'domains'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  result: 'success',
                  msg: '',
                  domains: [{ domain: 'example.com', allow_subdomains: false }],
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
  postRealmDomains: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              new_domain: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
                ).annotate({
                  description:
                    'An array containing the ID of the newly added domain\nand the submitted domain name string.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'new_domain'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [{ result: 'success', msg: '', new_domain: [1, 'example.com'] }],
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
  deleteRealmDomainsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmDomainsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmDeactivate: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmProfileFields: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              custom_fields: Schema.optionalKey(
                Schema.Array(CustomProfileFieldSchema).annotate({
                  description:
                    'An array containing all the custom profile fields defined in this\nZulip organization.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'custom_fields'].includes(
                    key,
                  ),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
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
  postRealmProfileFields: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The ID for the custom profile field.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'id'].includes(key),
                ),
              ),
            )
            .annotate({ jsonSchemaExamples: [{ result: 'success', msg: '', id: 9 }] })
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
  patchRealmProfileFields: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmProfileFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmProfileFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmUserSettingsDefaults: t.procedure
    .output(Schema.toStandardSchemaV1(IgnoredParametersSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmLinkifiers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              linkifiers: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      pattern: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The string regex pattern which represents the pattern that\nshould be linkified by this linkifier.\n',
                        }),
                      ),
                      url_template: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant\nURL template to be used for linkifying matches.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The ID of the linkifier.\n',
                        }),
                      ),
                      example_input: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
                        }),
                      ),
                      reverse_template: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
                        }),
                      ),
                      alternative_url_templates: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'pattern',
                          'url_template',
                          'id',
                          'example_input',
                          'reverse_template',
                          'alternative_url_templates',
                        ].includes(key),
                      ),
                    ),
                  ),
                ).annotate({
                  description:
                    'An ordered array of objects, where each object\ndescribes a linkifier.\n\nClients should always process linkifiers in the order given;\nthis is important if the realm has linkifiers with overlapping\npatterns. The order can be modified using [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'linkifiers'].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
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
  patchRealmLinkifiers: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmFilters: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The numeric ID assigned to this filter.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'id'].includes(key),
                ),
              ),
            )
            .annotate({ jsonSchemaExamples: [{ id: 42, result: 'success', msg: '' }] })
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
  deleteRealmFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ filter_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRealmFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ filter_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmPlaygrounds: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The numeric ID assigned to this playground.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'id'].includes(key),
                ),
              ),
            )
            .annotate({ jsonSchemaExamples: [{ id: 1, result: 'success', msg: '' }] })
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
  deleteRealmPlaygroundsPlaygroundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playground_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestWelcomeBotCustomMessage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              message_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The message_id of the test welcome bot custom message.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'message_id'].includes(key),
                ),
              ),
            )
            .annotate({ jsonSchemaExamples: [{ result: 'success', msg: '', message_id: 1 }] })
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
