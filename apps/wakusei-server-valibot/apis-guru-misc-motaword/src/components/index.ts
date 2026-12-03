import * as v from 'valibot'

export const AccountGlossaryUploadRequestSchema = v.object({
  glossary: v.pipe(
    v.file(),
    v.description('Glossary file. Currently supported formats: .xlsx, .tbx'),
  ),
})

export type AccountGlossaryUploadRequestSchema = v.InferOutput<
  typeof AccountGlossaryUploadRequestSchema
>

export const AccountStyleGuideUploadRequestSchema = v.object({
  styleguide: v.pipe(
    v.file(),
    v.description('Style guide file. Currently supported formats: .pdf, .docx, .txt'),
  ),
})

export type AccountStyleGuideUploadRequestSchema = v.InferOutput<
  typeof AccountStyleGuideUploadRequestSchema
>

export const ActiveWidgetSchema = v.object({
  allow_hash_in_url: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, hash params are included in filenames. When false, params are ignored.',
      ),
    ),
  ),
  allow_query_in_url: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, query params are included in filenames. When false, params are ignored.',
      ),
    ),
  ),
  auto_detect_source_language: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
  ),
  elements: v.optional(
    v.pipe(v.string(), v.description('Continuous project exclusive elements and rules')),
  ),
  follow_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Specify whether we should follow the user around in your website and automatically translate pages.',
      ),
    ),
  ),
  force_cache_refresh_interval: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  language_mappings: v.optional(
    v.pipe(v.string(), v.description('Continuous project language mappings')),
  ),
  live: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
      ),
    ),
  ),
  modify_links: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
      ),
    ),
  ),
  name: v.optional(v.string()),
  optimize_per_page: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
      ),
    ),
  ),
  pages: v.optional(v.pipe(v.string(), v.description('Continuous project page rules'))),
  path_regex: v.optional(v.pipe(v.string(), v.description('Custom regex for path-type URL mode.'))),
  position: v.optional(
    v.pipe(v.string(), v.description('Options are "bottom-left", "bottom-right", "in-place"')),
  ),
  query_name: v.pipe(
    v.optional(v.string(), 'locale'),
    v.description("Query parameter name to be used with query-type URL mode. Default is 'locale'."),
  ),
  reboot_on_url_change: v.optional(
    v.pipe(
      v.boolean(),
      v.description('When true, Active ecosystem reboots itself when url changes.'),
    ),
  ),
  restricted_domains: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "JSON string for a list of domains that this widget's API interactions are limited to.",
      ),
    ),
  ),
  sections: v.optional(v.pipe(v.string(), v.description('Continuous project section rules'))),
  test_mode: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
      ),
    ),
  ),
  theme: v.optional(v.pipe(v.string(), v.description('\\"light\\", \\"dark\\" OR custom JSON.'))),
  token: v.optional(
    v.pipe(
      v.string(),
      v.description('Token that you should use when you are using this widget on your website.'),
    ),
  ),
  url_change_mode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
      ),
    ),
  ),
  url_mode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
      ),
    ),
  ),
  use_cache: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
      ),
    ),
  ),
  use_dummy_translations: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
      ),
    ),
  ),
  variables: v.optional(
    v.pipe(v.string(), v.description('Continuous project variable definitions')),
  ),
})

export type ActiveWidgetSchema = v.InferOutput<typeof ActiveWidgetSchema>

export const HrefSchema = v.partial(v.object({ href: v.string() }))

export type HrefSchema = v.InferOutput<typeof HrefSchema>

export const LinksMetaSchema = v.partial(v.object({ self: HrefSchema }))

export type LinksMetaSchema = v.InferOutput<typeof LinksMetaSchema>

export const PagingLinksMetaSchema = v.intersect([
  LinksMetaSchema,
  v.partial(v.object({ next: v.string(), previous: v.string() })),
])

export type PagingLinksMetaSchema = v.InferOutput<typeof PagingLinksMetaSchema>

export const PagingMetaSchema = v.partial(
  v.object({
    paging: v.object({
      count: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      links: v.optional(PagingLinksMetaSchema),
      page: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        1n,
      ),
      per_page: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        10n,
      ),
      total_count: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  }),
)

export type PagingMetaSchema = v.InferOutput<typeof PagingMetaSchema>

export const ActiveWidgetListSchema = v.partial(
  v.object({ meta: PagingMetaSchema, widgets: v.array(ActiveWidgetSchema) }),
)

export type ActiveWidgetListSchema = v.InferOutput<typeof ActiveWidgetListSchema>

export const ActivityLinksSchema = v.intersect([
  LinksMetaSchema,
  v.partial(v.object({ comments: HrefSchema, project: HrefSchema })),
])

export type ActivityLinksSchema = v.InferOutput<typeof ActivityLinksSchema>

export const ActivitySchema = v.partial(
  v.object({
    activity_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    links: ActivityLinksSchema,
    source_text: v.pipe(v.string(), v.description('Source text')),
    target_text: v.pipe(
      v.string(),
      v.description(
        'Target text of the activity, which is actually the translation of the source text.',
      ),
    ),
    translator: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier of the translator/proofreader of this activity.'),
    ),
    type: v.pipe(
      v.picklist(['translated', 'proofread']),
      v.description("Currently there are two available activity types; 'translated', 'proofread'."),
    ),
  }),
)

export type ActivitySchema = v.InferOutput<typeof ActivitySchema>

export const ActivityListSchema = v.partial(
  v.object({ activities: v.array(ActivitySchema), meta: PagingMetaSchema }),
)

export type ActivityListSchema = v.InferOutput<typeof ActivityListSchema>

export const FileAsDataSchema = v.partial(
  v.object({
    data: v.pipe(v.string(), v.description('Base64 encoded contents of your file.')),
    name: v.pipe(v.string(), v.description('Name of your file')),
  }),
)

export type FileAsDataSchema = v.InferOutput<typeof FileAsDataSchema>

export const AddOrUpdateDocumentRequestSchema = v.partial(v.object({ document: FileAsDataSchema }))

export type AddOrUpdateDocumentRequestSchema = v.InferOutput<
  typeof AddOrUpdateDocumentRequestSchema
>

export const AddressSchema = v.partial(
  v.object({
    city: v.string(),
    country: v.string(),
    phone: v.string(),
    state: v.string(),
    street: v.string(),
    zip: v.string(),
  }),
)

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const AnalyticsCollectionSchema = v.partial(
  v.object({
    anonymousId: v.string(),
    properties: v.record(v.string(), v.string()),
    sessionId: v.string(),
    type: v.string(),
    userId: v.string(),
  }),
)

export type AnalyticsCollectionSchema = v.InferOutput<typeof AnalyticsCollectionSchema>

export const AnalyticsTokenSchema = v.partial(v.object({ jwt: v.string() }))

export type AnalyticsTokenSchema = v.InferOutput<typeof AnalyticsTokenSchema>

export const AsyncOperationStatusEnumSchema = v.optional(
  v.picklist(['sent', 'started', 'completed', 'failed']),
  'sent',
)

export type AsyncOperationStatusEnumSchema = v.InferOutput<typeof AsyncOperationStatusEnumSchema>

export const AsyncOperationStatusSchema = v.partial(
  v.object({
    duration: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('operation duration in milliseconds'),
    ),
    key: v.string(),
    message: v.object({}),
    status: AsyncOperationStatusEnumSchema,
  }),
)

export type AsyncOperationStatusSchema = v.InferOutput<typeof AsyncOperationStatusSchema>

export const AvailableVendorsFilterSchema = v.partial(
  v.object({
    corporateId: v.pipe(
      v.number(),
      v.description('Corporate account ID to filter for vendor authorization'),
    ),
    manualWorkPermission: v.pipe(
      v.boolean(),
      v.description('Filter vendors for manual work permission'),
    ),
    sourceLanguage: v.pipe(v.string(), v.description('Source language code')),
    targetLanguages: v.pipe(v.array(v.string()), v.description('List of target language codes.')),
    types: v.pipe(
      v.array(v.picklist(['translator', 'proofreader', 'both'])),
      v.description('List of vendor types'),
    ),
  }),
)

export type AvailableVendorsFilterSchema = v.InferOutput<typeof AvailableVendorsFilterSchema>

export const BillingAddressSchema = v.intersect([
  AddressSchema,
  v.object({
    name: v.pipe(
      v.optional(v.string(), ''),
      v.description('addressing name, such as company name. used in billing address.'),
    ),
  }),
])

export type BillingAddressSchema = v.InferOutput<typeof BillingAddressSchema>

export const BlogArticleLinksSchema = v.intersect([
  LinksMetaSchema,
  v.partial(
    v.object({ android: HrefSchema, header_image: HrefSchema, ios: HrefSchema, web: HrefSchema }),
  ),
])

export type BlogArticleLinksSchema = v.InferOutput<typeof BlogArticleLinksSchema>

export const BlogArticleSchema = v.partial(
  v.object({
    announcement_type: v.picklist(['article', 'case', 'famous-translators', 'sales']),
    author: v.string(),
    content: v.pipe(v.string(), v.description('Article content')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    excerpt: v.pipe(v.string(), v.description('Article excerpt')),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    language: v.pipe(v.string(), v.description('language code')),
    links: BlogArticleLinksSchema,
    slug: v.string(),
    title: v.string(),
    topic: v.string(),
  }),
)

export type BlogArticleSchema = v.InferOutput<typeof BlogArticleSchema>

export const BlogArticleListSchema = v.partial(
  v.object({ articles: v.array(BlogArticleSchema), meta: PagingMetaSchema }),
)

export type BlogArticleListSchema = v.InferOutput<typeof BlogArticleListSchema>

export const CMSchema = v.partial(
  v.object({
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type CMSchema = v.InferOutput<typeof CMSchema>

export const LanguageScoreSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type LanguageScoreSchema = v.InferOutput<typeof LanguageScoreSchema>

export const LanguagePairSchema = v.partial(
  v.object({ source_language: v.string(), target_language: v.string() }),
)

export type LanguagePairSchema = v.InferOutput<typeof LanguagePairSchema>

export const UserLinksSchema = v.intersect([
  LinksMetaSchema,
  v.partial(
    v.object({
      login_as: v.pipe(HrefSchema, v.description('Exculusive users only')),
      projects: v.pipe(HrefSchema, v.description('client users only')),
      responsivity: v.pipe(HrefSchema, v.description('vendor users only')),
      stats: HrefSchema,
    }),
  ),
])

export type UserLinksSchema = v.InferOutput<typeof UserLinksSchema>

export const SocialMediaSchema = v.partial(
  v.object({ facebook_url: v.string(), linkedIn_url: v.string(), twitter_url: v.string() }),
)

export type SocialMediaSchema = v.InferOutput<typeof SocialMediaSchema>

export const UserGroupSchema = v.partial(
  v.object({
    corporate_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    permissions: v.array(v.string()),
  }),
)

export type UserGroupSchema = v.InferOutput<typeof UserGroupSchema>

export const ProfileSurveySchema = v.partial(
  v.object({
    current_services: v.string(),
    daily_proofreading_capacity: v.string(),
    daily_translation_capacity: v.string(),
    dtp_software: v.string(),
    experience: v.string(),
    is_certified_translator: v.string(),
    is_sworn_translator: v.string(),
    memoq: v.string(),
    memsource: v.string(),
    omegat: v.string(),
    proofreader_experience: v.string(),
    provides_creative_writing_service: v.string(),
    provides_postedit_service: v.string(),
    reference: v.string(),
    sdl_trados: v.string(),
    skype_id: v.string(),
    smartcat: v.string(),
    smartling: v.string(),
    software: v.string(),
    specialization: v.string(),
    subtitle_edit: v.string(),
    subtitle_workshop: v.string(),
    translator_association: v.string(),
    transsuite_2000: v.string(),
    vendor_profile_lsp: v.string(),
    wordbee: v.string(),
    wordfast: v.string(),
    work_type: v.string(),
    work_with: v.string(),
    working_as: v.string(),
    working_timezone: v.string(),
    xbench: v.string(),
    xtm: v.string(),
  }),
)

export type ProfileSurveySchema = v.InferOutput<typeof ProfileSurveySchema>

export const TagSchema = v.string()

export type TagSchema = v.InferOutput<typeof TagSchema>

export const UserSchema = v.partial(
  v.object({
    billing: BillingAddressSchema,
    birthday: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    can_work_manual_files: v.pipe(
      v.boolean(),
      v.description('\\@deprecated. use `vendor` key'),
      v.metadata({ deprecated: true }),
    ),
    city: v.pipe(
      v.string(),
      v.description('\\@deprecated. use mailing or billing key.'),
      v.metadata({ deprecated: true }),
    ),
    client: v.partial(
      v.object({
        corporate: v.partial(
          v.object({
            email: v.string(),
            id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            logo: v.string(),
            name: v.string(),
            phone_number: v.string(),
          }),
        ),
        nps: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        subjects: v.record(
          v.string(),
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
    corporate_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    country: v.pipe(
      v.string(),
      v.description('\\@deprecated. use mailing or billing key.'),
      v.metadata({ deprecated: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
    do_not_contact: v.boolean(),
    email: v.string(),
    first_name: v.string(),
    has_pwd: v.boolean(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    is_client: v.boolean(),
    is_developer: v.boolean(),
    is_proofreader: v.pipe(
      v.boolean(),
      v.description('\\@deprecated. use `vendor` key'),
      v.metadata({ deprecated: true }),
    ),
    is_prospect: v.boolean(),
    is_sales_person: v.boolean(),
    is_vendor: v.boolean(),
    language_pairs: v.pipe(
      v.array(LanguagePairSchema),
      v.description('\\@deprecated. use `vendor` key'),
      v.metadata({ deprecated: true }),
    ),
    last_name: v.string(),
    last_seen_online_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
    links: UserLinksSchema,
    locale: v.pipe(v.string(), v.description('User Locale')),
    mailing: AddressSchema,
    name: v.string(),
    native_language: v.pipe(
      v.string(),
      v.description('\\@deprecated. Native language of user'),
      v.metadata({ deprecated: true }),
    ),
    nps: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('\\@deprecated. use /stats endpoint for the current nps value.'),
      v.metadata({ deprecated: true }),
    ),
    phone_number: v.string(),
    profile_picture_path: v.string(),
    social_media: SocialMediaSchema,
    state: v.pipe(
      v.string(),
      v.description('\\@deprecated. use mailing or billing key.'),
      v.metadata({ deprecated: true }),
    ),
    status: v.string(),
    street: v.pipe(
      v.string(),
      v.description('\\@deprecated. use mailing or billing key.'),
      v.metadata({ deprecated: true }),
    ),
    timezone: v.string(),
    tms_user_name: v.pipe(
      v.string(),
      v.description('\\@deprecated. use `vendor` key'),
      v.metadata({ deprecated: true }),
    ),
    user_groups: v.array(UserGroupSchema),
    vendor: v.partial(
      v.object({
        can_work_manual_files: v.boolean(),
        email_open_rate: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        is_frozen: v.boolean(),
        is_proofreader: v.boolean(),
        language_pairs: v.array(LanguagePairSchema),
        native_language: v.pipe(v.string(), v.description('Native language of user')),
        pam_tqs: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        paypal_email: v.string(),
        profile_survey: v.pipe(ProfileSurveySchema, v.description('Vendor Profile Survey answers')),
        require_1099: v.boolean(),
        tags: v.array(TagSchema),
        tms_user_name: v.string(),
        vendor_type: v.string(),
      }),
    ),
    zip_code: v.pipe(
      v.string(),
      v.description('\\@deprecated. use mailing or billing key. new key name is "zip".'),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.string(),
    help: v.string(),
    http_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.string(),
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ProjectLinksSchema = v.intersect([
  LinksMetaSchema,
  v.partial(
    v.object({
      documents: HrefSchema,
      glossaries: HrefSchema,
      payment: HrefSchema,
      'quote-pdf': HrefSchema,
      styleguides: HrefSchema,
    }),
  ),
])

export type ProjectLinksSchema = v.InferOutput<typeof ProjectLinksSchema>

export const VendorProjectPairSchema = v.object({
  currency: v.optional(v.string(), 'usd'),
  is_proofreader: v.optional(
    v.pipe(v.boolean(), v.description('Indicates if the vendor be able to proofred this pair')),
  ),
  proofreader: v.optional(UserSchema),
  proofreading_rate: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  source_language: v.optional(v.pipe(v.string(), v.description('Source language code'))),
  target_language: v.optional(v.pipe(v.string(), v.description('Target language code'))),
  translation_rate: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
})

export type VendorProjectPairSchema = v.InferOutput<typeof VendorProjectPairSchema>

export const VendorProjectRoleSchema = v.pipe(
  v.picklist(['translator', 'proofreader', 'both']),
  v.description(
    "Currently authed vendor's role in this project. If vendor has already joined, this contains the role they joined the project with. If not joined yet, this is the role that they can join the project with.",
  ),
)

export type VendorProjectRoleSchema = v.InferOutput<typeof VendorProjectRoleSchema>

export const ProjectSourceSchema = v.picklist(['api', 'web'])

export type ProjectSourceSchema = v.InferOutput<typeof ProjectSourceSchema>

export const ProjectStatusSchema = v.picklist([
  'pending',
  'started',
  'completed',
  'translated',
  'proofread',
])

export type ProjectStatusSchema = v.InferOutput<typeof ProjectStatusSchema>

export const ProjectSchema = v.partial(
  v.object({
    average_scores: v.record(v.string(), LanguageScoreSchema),
    budget_code: v.string(),
    callback_url: v.pipe(
      v.string(),
      v.description('Callback URL to notify when project status changed.'),
    ),
    can_pam_manage: v.boolean(),
    client: v.pipe(
      UserSchema,
      v.description(
        'User entity for Client. This is only given when project is requested with detailed=true',
      ),
    ),
    cm_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("Assigned admin's id"),
    ),
    completed_on: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    continuous_project_type: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
    custom: v.pipe(
      v.object({}),
      v.description('Custom data provided while creating a new project.'),
    ),
    delivery_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
    errors: v.pipe(
      v.array(ErrorSchema),
      v.description(
        'A list of errors. Visible when creating a project and uploading your documents at the same time, in case of multiple errors.',
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    is_api_project: v.boolean(),
    is_certified: v.boolean(),
    is_continuous: v.boolean(),
    is_manual: v.boolean(),
    links: ProjectLinksSchema,
    pairs: v.pipe(
      v.array(VendorProjectPairSchema),
      v.description(
        "Currently authed vendor's available working language pairs in this project. Includes rates per language pair. Includes complex pair logic such as bilingualism, project reverse pair enforcement etc.",
      ),
    ),
    pivoted_projects: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Quote IDs of pivots'),
    ),
    price: v.object({
      amount: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      base_amount: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      base_currency: v.optional(v.string(), 'usd'),
      currency: v.optional(v.string(), 'usd'),
      usd_amount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'USD is our base pricing currency. If `currency` is different, this will help.',
          ),
        ),
      ),
    }),
    price_without_discount: v.object({
      amount: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      base_amount: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      base_currency: v.optional(v.string(), 'usd'),
      currency: v.optional(v.string(), 'usd'),
      usd_amount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'USD is our base pricing currency. If `currency` is different, this will help.',
          ),
        ),
      ),
    }),
    role: VendorProjectRoleSchema,
    should_send_client_survey: v.boolean(),
    source: v.pipe(
      ProjectSourceSchema,
      v.description(
        'The source platform where this project was first created. Current options are "api", "web".',
      ),
    ),
    source_language: v.string(),
    status: ProjectStatusSchema,
    subjects: v.array(v.string()),
    target_languages: v.array(v.string()),
    tms_name: v.pipe(
      v.string(),
      v.description('TMS project name for this MW project. Requires privileged scope.'),
    ),
    valid_until: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time. Available only if status is `pending`.'),
    ),
    vendor_word_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    word_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    word_count_analysis: v.partial(
      v.object({
        base: v.number(),
        duplicate: v.number(),
        exclusion: v.number(),
        final: v.number(),
        tm: v.number(),
      }),
    ),
  }),
)

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const CallbackResultSchema = v.partial(
  v.object({
    data: ProjectSchema,
    result: v.pipe(v.string(), v.description('Callback response returned from `url`.')),
    type: ProjectStatusSchema,
    url: v.pipe(v.string(), v.description('The URL that received the callback.')),
  }),
)

export type CallbackResultSchema = v.InferOutput<typeof CallbackResultSchema>

export const CancelProjectRequestSchema = v.partial(
  v.object({ reason: v.pipe(v.string(), v.description('Cancellation reason')) }),
)

export type CancelProjectRequestSchema = v.InferOutput<typeof CancelProjectRequestSchema>

export const ProofreaderWithLanguageSchema = v.partial(
  v.object({
    full_name: v.pipe(v.string(), v.description('full name of the proofreader')),
    id: v.pipe(v.number(), v.description('proofreader id')),
    language: v.pipe(v.string(), v.description('language code (i.e en-US)')),
    vendor_link: v.pipe(
      v.string(),
      v.description('link to the vendor that can be only used in motaword admin application'),
    ),
  }),
)

export type ProofreaderWithLanguageSchema = v.InferOutput<typeof ProofreaderWithLanguageSchema>

export const ClientProfileSchema = v.partial(
  v.object({
    account_creation_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    client_project_count: v.pipe(
      v.number(),
      v.description('total project count that this client sent'),
    ),
    corporate: v.pipe(v.string(), v.description('corporate name')),
    corporate_id: v.pipe(v.number(), v.description('corporate id')),
    corporate_user_count: v.pipe(v.number(), v.description('total user count in a corporation')),
    frequent_file_extension: v.pipe(
      v.string(),
      v.description('the file extension for the files that usually this client sent'),
    ),
    frequent_language_pairs: v.pipe(v.array(v.string()), v.description('frequent language pairs')),
    full_name: v.pipe(v.string(), v.description('full name of the client')),
    growth: v.pipe(
      v.boolean(),
      v.description(
        'The answer for the question "Is there any growth for this corporate\'s spending". The values can be true, false or null if the corporate is oour client for less than 6 months',
      ),
    ),
    is_complex: v.pipe(
      v.boolean(),
      v.description('the answer for the question "Is this client usually sent complex projects?"'),
    ),
    last_12_months_spending: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description("corporate's spending in twelve months"),
    ),
    last_project: v.pipe(
      v.number(),
      v.description('the quote number for the last project of this client'),
    ),
    last_project_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('the creation date of the last project that is sent by this client'),
    ),
    last_proofreaders: v.pipe(
      v.array(ProofreaderWithLanguageSchema),
      v.description('list of prooofreaders for the target languages of last project'),
    ),
    notes: v.pipe(
      v.array(v.string()),
      v.description('notes that is submited for this client and/or with her projects'),
    ),
    nps: v.pipe(
      v.partial(
        v.object({
          average: v.pipe(
            v.partial(
              v.object({
                completed_surveys_count: v.pipe(
                  v.number(),
                  v.description('total number of completed survey count by this client'),
                ),
                score: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('average score for all coompleted surveys'),
                ),
              }),
            ),
            v.description('information for all nps survey that this client completed'),
          ),
          last: v.pipe(
            v.partial(
              v.object({
                completion_date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('last surveys completion date'),
                ),
                score: v.pipe(v.number(), v.description('score that the client gave us')),
              }),
            ),
            v.description('last survey info'),
          ),
        }),
      ),
      v.description('net promoter score info for this client'),
    ),
    user_rank_in_project_count: v.pipe(
      v.number(),
      v.description(
        'rank of the user in all corporate users for project count. If the user is the most active user foor sending projects her rank is 1',
      ),
    ),
    user_rank_in_spending: v.pipe(
      v.number(),
      v.description(
        'rank of the user in all corporate users for total spending. If the user is the most active user for spending her rank is 1',
      ),
    ),
  }),
)

export type ClientProfileSchema = v.InferOutput<typeof ClientProfileSchema>

export const ClientProjectStatSchema = v.partial(
  v.object({
    languages: v.array(v.string()),
    month: v.string(),
    number_of_projects: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_spending: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    week: v.string(),
  }),
)

export type ClientProjectStatSchema = v.InferOutput<typeof ClientProjectStatSchema>

export const ClientProjectStatsSchema = v.partial(
  v.object({ stats: v.array(ClientProjectStatSchema) }),
)

export type ClientProjectStatsSchema = v.InferOutput<typeof ClientProjectStatsSchema>

export const MonetarySchema = v.object({
  amount: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  currency: v.optional(v.string(), 'usd'),
})

export type MonetarySchema = v.InferOutput<typeof MonetarySchema>

export const ClientStatsSchema = v.partial(
  v.object({
    document_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    nps: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    started_project_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_discounted: MonetarySchema,
    total_project_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_spending: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    translator_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ClientStatsSchema = v.InferOutput<typeof ClientStatsSchema>

export const LanguageStringStatSchema = v.partial(
  v.object({
    project_string_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    source_language: v.string(),
    tm_string_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type LanguageStringStatSchema = v.InferOutput<typeof LanguageStringStatSchema>

export const ClientStringStatsSchema = v.partial(
  v.object({
    language_counts: v.array(LanguageStringStatSchema),
    total_project_strings_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_tm_strings_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ClientStringStatsSchema = v.InferOutput<typeof ClientStringStatsSchema>

export const ClientStringTranslationSchema = v.partial(
  v.object({
    content: v.string(),
    last_changed: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    resource: v.string(),
    resource_id: v.string(),
    state: v.picklist(['Translated', 'Approved']),
    target_language: v.string(),
  }),
)

export type ClientStringTranslationSchema = v.InferOutput<typeof ClientStringTranslationSchema>

export const ClientStringWithTranslationsSchema = v.partial(
  v.object({
    content: v.string(),
    language: v.string(),
    last_changed: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    translations: v.array(ClientStringTranslationSchema),
  }),
)

export type ClientStringWithTranslationsSchema = v.InferOutput<
  typeof ClientStringWithTranslationsSchema
>

export const ClientStringsSchema = v.partial(
  v.object({ meta: PagingMetaSchema, strings: v.array(ClientStringWithTranslationsSchema) }),
)

export type ClientStringsSchema = v.InferOutput<typeof ClientStringsSchema>

export const CommentLinksSchema = v.intersect([
  LinksMetaSchema,
  v.partial(
    v.object({
      activity: v.pipe(
        HrefSchema,
        v.description('Link to the activity to which this comment was submitted.'),
      ),
      project: HrefSchema,
    }),
  ),
])

export type CommentLinksSchema = v.InferOutput<typeof CommentLinksSchema>

export const CommentSchema = v.object({
  comment: v.pipe(v.string(), v.description('Comment text.')),
  commented_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  links: v.optional(CommentLinksSchema),
})

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const CommentListSchema = v.partial(
  v.object({ activities: v.array(CommentSchema), meta: PagingMetaSchema }),
)

export type CommentListSchema = v.InferOutput<typeof CommentListSchema>

export const CommissionSchema = v.partial(
  v.object({
    amount: MonetarySchema,
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    project: ProjectSchema,
    status: v.picklist(['completed', 'unclaimed', 'failed', 'sent', 'waiting', 'waiting_invoice']),
  }),
)

export type CommissionSchema = v.InferOutput<typeof CommissionSchema>

export const CommissionListSchema = v.partial(
  v.object({ commissions: v.array(CommissionSchema), meta: PagingMetaSchema }),
)

export type CommissionListSchema = v.InferOutput<typeof CommissionListSchema>

export const CommissionStatsSchema = v.partial(
  v.object({
    balance: MonetarySchema,
    paid: MonetarySchema,
    quote_total: MonetarySchema,
    total: MonetarySchema,
  }),
)

export type CommissionStatsSchema = v.InferOutput<typeof CommissionStatsSchema>

export const ContinuousProjectLinksSchema = v.intersect([
  LinksMetaSchema,
  v.partial(
    v.object({
      editors: v.record(
        v.string(),
        v.pipe(
          HrefSchema,
          v.description('MotaWord editor link for this file, in this language code.'),
        ),
      ),
    }),
  ),
])

export type ContinuousProjectLinksSchema = v.InferOutput<typeof ContinuousProjectLinksSchema>

export const SubscriptionSchema = v.partial(
  v.object({
    downgrade: v.pipe(v.array(v.string()), v.description('Stripe downgradable plan')),
    payment_method: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Stripe subscription plan payment card internal id'),
    ),
    period_end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Stripe plan period end'),
    ),
    plan_id: v.pipe(v.string(), v.description('Stripe subscription plan id')),
    plan_name: v.pipe(v.string(), v.description('Stripe subscription plan name')),
    price: v.pipe(v.string(), v.description('Stripe plan price')),
    products: v.array(v.any()),
    schedule_name: v.pipe(v.string(), v.description('Stripe Scheduled plan period end')),
    schedule_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Stripe Scheduled start date'),
    ),
    subscription_id: v.pipe(v.string(), v.description('Stripe subscription id for this project')),
    upgrade: v.pipe(v.array(v.string()), v.description('Stripe upgradable plan')),
    withTrial: v.pipe(v.any(), v.description('Stripe plan trial')),
  }),
)

export type SubscriptionSchema = v.InferOutput<typeof SubscriptionSchema>

export const ContinuousProjectSchema = v.partial(
  v.object({
    analytics_enabled: v.pipe(
      v.boolean(),
      v.description('Should we collect analytics data from Active for this continuous project?'),
    ),
    auto_start_postedit: v.pipe(
      v.boolean(),
      v.description(
        'Immediately start post-editing project for translation requests that are applied MT.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    is_enabled: v.boolean(),
    last_activity_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    links: ContinuousProjectLinksSchema,
    mt_enabled: v.pipe(
      v.boolean(),
      v.description('Immediately apply MT on translation requests if they are missing from TM.'),
    ),
    mt_engine: v.pipe(
      v.string(),
      v.description('One of "MOTAWORD", "GOOGLE", "AMAZON", "MS". Default is "MOTAWORD".'),
    ),
    name: v.string(),
    postedit_enabled: v.pipe(
      v.boolean(),
      v.description('Get an instant quote for translation requests that are applied MT.'),
    ),
    source_language: v.string(),
    status: v.pipe(
      v.string(),
      v.description(
        'One of "a => ACTIVE", "i => INACTIVE", "d => DELETED", "c => SCHEDULED CANCELLATION", "p => SCHEDULED CHANGE"',
      ),
    ),
    subscription: SubscriptionSchema,
    target_languages: v.array(v.string()),
    type: v.pipe(
      v.string(),
      v.description('Continuous project type. We currently have only 2 types, NULL and "active".'),
    ),
    word_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ContinuousProjectSchema = v.InferOutput<typeof ContinuousProjectSchema>

export const ContinuousProjectCachedStringsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('source > target map of strings for translations'),
)

export type ContinuousProjectCachedStringsSchema = v.InferOutput<
  typeof ContinuousProjectCachedStringsSchema
>

export const ContinuousProjectLanguageCacheSchema = v.pipe(
  v.partial(
    v.object({
      mt: ContinuousProjectCachedStringsSchema,
      nonparsed: ContinuousProjectCachedStringsSchema,
      tm: ContinuousProjectCachedStringsSchema,
    }),
  ),
  v.description('TM, MT and Nonparsed cache list for translations'),
)

export type ContinuousProjectLanguageCacheSchema = v.InferOutput<
  typeof ContinuousProjectLanguageCacheSchema
>

export const ContinuousProjectCacheSchema = v.pipe(
  v.partial(
    v.object({
      meta: PagingMetaSchema,
      translations: v.record(v.string(), ContinuousProjectLanguageCacheSchema),
    }),
  ),
  v.description('Continuous project cache for translations per target language.'),
)

export type ContinuousProjectCacheSchema = v.InferOutput<typeof ContinuousProjectCacheSchema>

export const ContinuousProjectCostsSchema = v.partial(
  v.object({
    mt: MonetarySchema,
    post_edit: MonetarySchema,
    saved: MonetarySchema,
    total: MonetarySchema,
  }),
)

export type ContinuousProjectCostsSchema = v.InferOutput<typeof ContinuousProjectCostsSchema>

export const DocumentLinksSchema = v.intersect([
  LinksMetaSchema,
  v.partial(
    v.object({
      admins: v.record(
        v.string(),
        v.pipe(
          HrefSchema,
          v.description('MotaWord admin link for this file, in this language code.'),
        ),
      ),
      download: HrefSchema,
      editors: v.record(
        v.string(),
        v.pipe(
          HrefSchema,
          v.description('MotaWord editor link for this file, in this language code.'),
        ),
      ),
      'preview-box': v.pipe(
        HrefSchema,
        v.description(
          'Box.com URL to preview this document. This URL is temporary. You need to re-fetch the file to refresh the Box.com preview URL. Available for documents and style guides.',
        ),
      ),
      'preview-pdf': v.pipe(
        HrefSchema,
        v.description(
          'This is our fallback preview URL, providing a PDF file. Use this file to embed in your PDF viewer. Available for documents and style guides.',
        ),
      ),
      'preview-pdf-viewer': v.pipe(
        HrefSchema,
        v.description(
          'This is another version of preview-pdf, this time pointing to a preview viewer page on front application. This page requires authentication and comes with its own PDF viewer.',
        ),
      ),
      progress: v.pipe(HrefSchema, v.description('Progress endpoint URL for this file')),
      project: HrefSchema,
      strings: v.pipe(HrefSchema, v.description('Strings endpoint URL for this file')),
      thumbnail: v.pipe(
        HrefSchema,
        v.description(
          'Thumbnail preview URL of the document. If doc has a page structure, this is probably only the first page.',
        ),
      ),
    }),
  ),
])

export type DocumentLinksSchema = v.InferOutput<typeof DocumentLinksSchema>

export const ContinuousProjectDocumentSchema = v.partial(
  v.object({
    billed_word_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.string(),
    links: DocumentLinksSchema,
    name: v.string(),
    post_edit_enabled: v.boolean(),
    project_id: v.string(),
    source_language: v.string(),
    target_languages: v.array(v.string()),
    word_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ContinuousProjectDocumentSchema = v.InferOutput<typeof ContinuousProjectDocumentSchema>

export const ContinuousProjectDocumentListSchema = v.partial(
  v.object({ documents: v.array(ContinuousProjectDocumentSchema), meta: PagingMetaSchema }),
)

export type ContinuousProjectDocumentListSchema = v.InferOutput<
  typeof ContinuousProjectDocumentListSchema
>

export const ContinuousProjectDocumentProgressBodySchema = v.partial(
  v.object({ documentName: v.string(), filterByLanguage: v.string() }),
)

export type ContinuousProjectDocumentProgressBodySchema = v.InferOutput<
  typeof ContinuousProjectDocumentProgressBodySchema
>

export const ContinuousProjectDocumentStringsBodySchema = v.partial(
  v.object({ documentName: v.string() }),
)

export type ContinuousProjectDocumentStringsBodySchema = v.InferOutput<
  typeof ContinuousProjectDocumentStringsBodySchema
>

export const InvoiceLinksSchema = v.intersect([
  LinksMetaSchema,
  v.partial(
    v.object({
      corporate: HrefSchema,
      html: HrefSchema,
      json: HrefSchema,
      pdf: HrefSchema,
      project: HrefSchema,
      view: HrefSchema,
    }),
  ),
])

export type InvoiceLinksSchema = v.InferOutput<typeof InvoiceLinksSchema>

export const InvoiceSchema = v.object({
  amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Monetary amount'),
    ),
  ),
  base_amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Monetary amount'),
    ),
  ),
  base_currency: v.optional(v.string(), 'usd'),
  billing: v.optional(BillingAddressSchema),
  currency: v.optional(v.string(), 'usd'),
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  invoice_no: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  invoiced_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
  ),
  links: v.optional(InvoiceLinksSchema),
  status: v.optional(v.string()),
})

export type InvoiceSchema = v.InferOutput<typeof InvoiceSchema>

export const ContinuousProjectInvoicesSchema = v.partial(
  v.object({ invoices: v.array(InvoiceSchema) }),
)

export type ContinuousProjectInvoicesSchema = v.InferOutput<typeof ContinuousProjectInvoicesSchema>

export const ContinuousProjectLanguageSchema = v.partial(
  v.object({ code: v.string(), is_enabled: v.boolean() }),
)

export type ContinuousProjectLanguageSchema = v.InferOutput<typeof ContinuousProjectLanguageSchema>

export const ProgressSubSchema = v.partial(
  v.object({
    proofreading: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    total: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    translation: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    word_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ProgressSubSchema = v.InferOutput<typeof ProgressSubSchema>

export const ProgressLinkSchema = v.intersect([
  LinksMetaSchema,
  v.partial(v.object({ project: HrefSchema })),
])

export type ProgressLinkSchema = v.InferOutput<typeof ProgressLinkSchema>

export const ProgressSchema = v.intersect([
  v.partial(
    v.object({
      languages: v.record(v.string(), ProgressSubSchema),
      links: ProgressLinkSchema,
      project_status: ProjectStatusSchema,
    }),
  ),
  ProgressSubSchema,
])

export type ProgressSchema = v.InferOutput<typeof ProgressSchema>

export const ContinuousProjectWordCountsSchema = v.partial(
  v.object({
    mt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    post_edit: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ContinuousProjectWordCountsSchema = v.InferOutput<
  typeof ContinuousProjectWordCountsSchema
>

export const ContinuousProjectProgressSchema = v.partial(
  v.object({
    costs: ContinuousProjectCostsSchema,
    progress: ProgressSchema,
    word_counts: ContinuousProjectWordCountsSchema,
  }),
)

export type ContinuousProjectProgressSchema = v.InferOutput<typeof ContinuousProjectProgressSchema>

export const ContinuousProjectUpdateContentSchema = v.partial(
  v.object({
    analytics_enabled: v.boolean(),
    auto_start_postedit: v.boolean(),
    is_enabled: v.boolean(),
    languages: v.array(ContinuousProjectLanguageSchema),
    mt_enabled: v.boolean(),
    name: v.string(),
    postedit_enabled: v.boolean(),
  }),
)

export type ContinuousProjectUpdateContentSchema = v.InferOutput<
  typeof ContinuousProjectUpdateContentSchema
>

export const ContinuousProjectsListSchema = v.partial(
  v.object({ meta: PagingMetaSchema, projects: v.array(ContinuousProjectSchema) }),
)

export type ContinuousProjectsListSchema = v.InferOutput<typeof ContinuousProjectsListSchema>

export const CorporateAccountSchema = v.partial(
  v.object({
    billing: BillingAddressSchema,
    domain: v.string(),
    email: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    logo: v.string(),
    name: v.string(),
    web_site: v.pipe(
      v.string(),
      v.description('Deprecated, use `domain`.'),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type CorporateAccountSchema = v.InferOutput<typeof CorporateAccountSchema>

export const CreditCardSchema = v.partial(
  v.object({
    bin: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    is_default: v.boolean(),
    payment_code: v.string(),
  }),
)

export type CreditCardSchema = v.InferOutput<typeof CreditCardSchema>

export const DeliveryPredictionInLanguageSchema = v.partial(
  v.object({
    language: v.string(),
    late: v.pipe(v.boolean(), v.description('true for late, false for on-time delivery')),
    probability: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type DeliveryPredictionInLanguageSchema = v.InferOutput<
  typeof DeliveryPredictionInLanguageSchema
>

export const DeliveryPredictionPayloadSchema = v.partial(
  v.object({
    projectId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DeliveryPredictionPayloadSchema = v.InferOutput<typeof DeliveryPredictionPayloadSchema>

export const DeliveryPredictionResponseSchema = v.partial(
  v.object({ result: v.array(DeliveryPredictionInLanguageSchema) }),
)

export type DeliveryPredictionResponseSchema = v.InferOutput<
  typeof DeliveryPredictionResponseSchema
>

export const DeprecatedStringTranslationContentSchema = v.partial(
  v.object({
    contents: v.array(v.string()),
    source_language: v.string(),
    target_languages: v.array(v.string()),
  }),
)

export type DeprecatedStringTranslationContentSchema = v.InferOutput<
  typeof DeprecatedStringTranslationContentSchema
>

export const ManualFileSchema = v.partial(
  v.object({
    driveFileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isProofread: v.boolean(),
    isTranslated: v.boolean(),
    language: v.string(),
    proofreadingFileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    translationFileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ManualFileSchema = v.InferOutput<typeof ManualFileSchema>

export const DocumentSchema = v.partial(
  v.object({
    file_type: v.pipe(v.string(), v.description('Extension of the file')),
    has_custom_package: v.boolean(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    links: DocumentLinksSchema,
    manual_files: v.array(ManualFileSchema),
    name: v.string(),
    project_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    review_in_manual_editor: v.boolean(),
    scheme: v.object({}),
    search_score: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    source_language: v.string(),
    subject: v.string(),
    target_languages: v.array(v.string()),
    uploaded_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
    word_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DocumentSchema = v.InferOutput<typeof DocumentSchema>

export const DocumentInSearchSchema = v.intersect([
  DocumentSchema,
  v.partial(v.object({ search_result_reason: v.string() })),
])

export type DocumentInSearchSchema = v.InferOutput<typeof DocumentInSearchSchema>

export const DocumentListSchema = v.partial(
  v.object({ documents: v.array(DocumentSchema), meta: PagingMetaSchema }),
)

export type DocumentListSchema = v.InferOutput<typeof DocumentListSchema>

export const DocumentSubjectsSchema = v.partial(v.object({ name: v.string() }))

export type DocumentSubjectsSchema = v.InferOutput<typeof DocumentSubjectsSchema>

export const LinkedSourceDocumentSchema = v.partial(
  v.object({
    name: v.string(),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('file size in bytes. optional.'),
    ),
    source: v.pipe(
      v.picklist(['dropbox', 'googledrive', 'icloud']),
      v.description(
        'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
      ),
    ),
    url: v.pipe(v.string(), v.url()),
  }),
)

export type LinkedSourceDocumentSchema = v.InferOutput<typeof LinkedSourceDocumentSchema>

export const DocumentUpdatesSchema = v.partial(
  v.object({
    'documents[]': v.pipe(
      v.array(v.file()),
      v.description('You can add as many files as you want in documents[] parameter.'),
    ),
    'schemes[]': v.pipe(
      v.string(),
      v.description(
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
      ),
    ),
    'source-links[]': v.pipe(
      v.array(LinkedSourceDocumentSchema),
      v.description(
        'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
      ),
    ),
  }),
)

export type DocumentUpdatesSchema = v.InferOutput<typeof DocumentUpdatesSchema>

export const DocumentUploadRequestSchema = v.partial(
  v.object({
    documents: v.pipe(
      v.file(),
      v.description(
        'Single file data. The name is plural to provide a consistent naming convention.',
      ),
    ),
    schemes: v.pipe(
      v.string(),
      v.description(
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
      ),
    ),
    'source-link': LinkedSourceDocumentSchema,
  }),
)

export type DocumentUploadRequestSchema = v.InferOutput<typeof DocumentUploadRequestSchema>

export const EarningSchema = v.object({
  amount: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  currency: v.optional(v.string(), 'usd'),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
  ),
  status: v.optional(v.picklist(['paid', 'pending', 'failed'])),
  words: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  words_approved: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  words_translated: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type EarningSchema = v.InferOutput<typeof EarningSchema>

export const ProjectTQSSchema = v.partial(
  v.object({
    is_above_average: v.pipe(
      v.boolean(),
      v.description(
        'Is this score above or below the average among other vendors in the same project?',
      ),
    ),
    score: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    strings_edited: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The number of translated strings by this translator which was edited by a proofreader.',
      ),
    ),
    strings_translated: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of translated strings by this translator.'),
    ),
  }),
)

export type ProjectTQSSchema = v.InferOutput<typeof ProjectTQSSchema>

export const EarningWithTQSSchema = v.intersect([
  EarningSchema,
  ProjectTQSSchema,
  v.partial(
    v.object({
      project_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
])

export type EarningWithTQSSchema = v.InferOutput<typeof EarningWithTQSSchema>

export const EarningsSchema = v.partial(
  v.object({
    completed: v.array(EarningWithTQSSchema),
    ongoing: v.array(EarningWithTQSSchema),
    total: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type EarningsSchema = v.InferOutput<typeof EarningsSchema>

export const EmailSchema = v.partial(v.object({ email: v.string() }))

export type EmailSchema = v.InferOutput<typeof EmailSchema>

export const FileNeedsVendorSchema = v.partial(
  v.object({
    fileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    guid: v.string(),
    projectId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    reason: v.string(),
    targetLanguage: v.array(v.string()),
    taskType: v.array(v.string()),
  }),
)

export type FileNeedsVendorSchema = v.InferOutput<typeof FileNeedsVendorSchema>

export const SimpleModelSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type SimpleModelSchema = v.InferOutput<typeof SimpleModelSchema>

export const FilterContentsSchema = v.partial(
  v.object({
    budget_codes: v.array(v.string()),
    categories: v.array(v.string()),
    clients: v.array(SimpleModelSchema),
    documents: v.array(SimpleModelSchema),
    projects: v.array(SimpleModelSchema),
    severities: v.array(v.string()),
    source_languages: v.array(v.string()),
    subjects: v.array(v.string()),
    target_languages: v.array(v.string()),
    vendors: v.array(SimpleModelSchema),
  }),
)

export type FilterContentsSchema = v.InferOutput<typeof FilterContentsSchema>

export const FilterDatesSchema = v.partial(
  v.object({
    date_from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    date_to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
  }),
)

export type FilterDatesSchema = v.InferOutput<typeof FilterDatesSchema>

export const FilterVendorRequestSchema = v.partial(
  v.object({
    clients: v.array(v.pipe(v.number(), v.integer())),
    communication_channel: v.array(v.string()),
    corporate_ids_for_auth: v.array(v.pipe(v.number(), v.integer())),
    corporates: v.array(v.pipe(v.number(), v.integer())),
    country: v.array(v.string()),
    created_at: v.string(),
    current_services: v.array(v.string()),
    daily_proofreading_capacity: v.pipe(v.number(), v.integer()),
    daily_translation_capacity: v.pipe(v.number(), v.integer()),
    destination_languages: v.array(v.pipe(v.number(), v.integer())),
    dtp_software: v.array(v.string()),
    email_address: v.string(),
    experience: v.array(v.string()),
    first_name: v.string(),
    id: v.array(v.pipe(v.number(), v.integer())),
    is_certified_translator: v.boolean(),
    is_sworn_translator: v.boolean(),
    language_pairs: v.array(v.array(v.pipe(v.number(), v.integer()))),
    last_name: v.string(),
    last_online: v.string(),
    last_worked: v.string(),
    memoq: v.pipe(v.number(), v.integer()),
    memsource: v.pipe(v.number(), v.integer()),
    min_tqs: v.number(),
    omegat: v.pipe(v.number(), v.integer()),
    project_count: v.pipe(v.number(), v.integer()),
    proofreader_experience: v.pipe(v.number(), v.integer()),
    provides_creative_writing_service: v.boolean(),
    provides_postedit_service: v.boolean(),
    quote_file_subjects: v.array(v.string()),
    reference: v.string(),
    sdl_trados: v.pipe(v.number(), v.integer()),
    search: v.string(),
    skype_id: v.string(),
    smartcat: v.pipe(v.number(), v.integer()),
    smartling: v.pipe(v.number(), v.integer()),
    source_languages: v.array(v.pipe(v.number(), v.integer())),
    specialization: v.array(v.string()),
    status: v.array(v.string()),
    subtitle_edit: v.pipe(v.number(), v.integer()),
    subtitle_workshop: v.pipe(v.number(), v.integer()),
    translator_association: v.string(),
    transsuite_2000: v.pipe(v.number(), v.integer()),
    user_working_timezone: v.array(v.string()),
    vendor_profile_lsp: v.string(),
    vendor_tags: v.array(v.string()),
    vendor_type: v.array(v.string()),
    vendor_working_timezone: v.array(v.string()),
    word_count: v.pipe(v.number(), v.integer()),
    wordbee: v.pipe(v.number(), v.integer()),
    wordfast: v.pipe(v.number(), v.integer()),
    work_type: v.string(),
    work_with: v.string(),
    working_as: v.array(v.string()),
    xbench: v.pipe(v.number(), v.integer()),
    xtm: v.pipe(v.number(), v.integer()),
  }),
)

export type FilterVendorRequestSchema = v.InferOutput<typeof FilterVendorRequestSchema>

export const FormatsSchema = v.partial(
  v.object({
    documents: v.partial(v.object({ extensions: v.array(v.string()), mimes: v.array(v.string()) })),
    glossaries: v.partial(v.object({ extensions: v.array(v.string()) })),
    styleguides: v.partial(v.object({ extensions: v.array(v.string()) })),
  }),
)

export type FormatsSchema = v.InferOutput<typeof FormatsSchema>

export const GetQuotesForDocumentsBodySchema = v.partial(
  v.object({
    files: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type GetQuotesForDocumentsBodySchema = v.InferOutput<typeof GetQuotesForDocumentsBodySchema>

export const GetQuotesForLanguagesBodySchema = v.partial(
  v.object({ languages: v.array(v.string()) }),
)

export type GetQuotesForLanguagesBodySchema = v.InferOutput<typeof GetQuotesForLanguagesBodySchema>

export const GlossarySchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    links: DocumentLinksSchema,
    name: v.string(),
    uploaded_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
  }),
)

export type GlossarySchema = v.InferOutput<typeof GlossarySchema>

export const GlossaryListSchema = v.partial(
  v.object({ glossaries: v.array(GlossarySchema), meta: PagingMetaSchema }),
)

export type GlossaryListSchema = v.InferOutput<typeof GlossaryListSchema>

export const GlossaryUploadRequestSchema = v.object({
  glossaries: v.pipe(
    v.file(),
    v.description(
      'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
    ),
  ),
})

export type GlossaryUploadRequestSchema = v.InferOutput<typeof GlossaryUploadRequestSchema>

export const InstantContentsTranslationResultSchema = v.partial(
  v.object({
    results: v.pipe(
      v.record(v.string(), v.string()),
      v.description('a map of source string > translated string.'),
    ),
  }),
)

export type InstantContentsTranslationResultSchema = v.InferOutput<
  typeof InstantContentsTranslationResultSchema
>

export const InstantFilesTranslationResultSchema = v.partial(
  v.object({
    results: v.pipe(
      v.record(v.string(), v.string()),
      v.description('a map of source file name > base64-encoded translated file.'),
    ),
  }),
)

export type InstantFilesTranslationResultSchema = v.InferOutput<
  typeof InstantFilesTranslationResultSchema
>

export const InstantTranslationFilterSchema = v.partial(
  v.object({ skipMt: v.array(v.string()), skipPostEdit: v.array(v.string()) }),
)

export type InstantTranslationFilterSchema = v.InferOutput<typeof InstantTranslationFilterSchema>

export const InstantTranslationRequestSchema = v.partial(
  v.object({
    contents: v.pipe(
      v.array(v.string()),
      v.description(
        'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
      ),
    ),
    documents: v.pipe(
      v.array(FileAsDataSchema),
      v.description('You can add as many files as you want in documents parameter.'),
    ),
    filters: InstantTranslationFilterSchema,
    meta: v.pipe(
      v.object({}),
      v.description(
        'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
      ),
    ),
  }),
)

export type InstantTranslationRequestSchema = v.InferOutput<typeof InstantTranslationRequestSchema>

export const InstantTranslationResultSchema = v.union([
  InstantContentsTranslationResultSchema,
  InstantFilesTranslationResultSchema,
])

export type InstantTranslationResultSchema = v.InferOutput<typeof InstantTranslationResultSchema>

export const IntegrationsTokenSchema = v.partial(v.object({ token: v.string() }))

export type IntegrationsTokenSchema = v.InferOutput<typeof IntegrationsTokenSchema>

export const InvitedVendorSchema = v.partial(
  v.object({
    action: v.pipe(v.string(), v.description('Action to be taken')),
    email_open_rate: v.pipe(v.number(), v.description('Email opening rate of the vendor')),
    is_entered: v.pipe(v.boolean(), v.description('Did the vendor enter the given project')),
    is_get_paid: v.pipe(v.boolean(), v.description('Is vendor get ever paid?')),
    is_worked: v.pipe(v.boolean(), v.description('Did the vendor work on the given project')),
    is_worked_in_any_project: v.pipe(
      v.boolean(),
      v.description('Vendors working status in any project'),
    ),
    last_project_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Last project date'),
    ),
    project_status_when_interacted: v.pipe(
      v.number(),
      v.description('Project translation percentage when interacted with the vendor'),
    ),
    registration_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Registration date'),
    ),
    responsiveness: v.pipe(v.number(), v.description('Responsiveness of the vendor')),
    user_id: v.pipe(v.number(), v.description('Id in the Users')),
    vendor_id: v.pipe(v.number(), v.description('Id in the Vendors')),
    vendor_name: v.pipe(v.string(), v.description('The name of the vendor')),
    vendor_type: v.pipe(
      v.string(),
      v.description('Type of the vendor in the given project namely translator or proofreader'),
    ),
  }),
)

export type InvitedVendorSchema = v.InferOutput<typeof InvitedVendorSchema>

export const InvitedVendorsByLanguageSchema = v.partial(
  v.object({
    invited_vendors: v.pipe(
      v.array(InvitedVendorSchema),
      v.description('Invited vendors for this target language'),
    ),
    target_language: v.pipe(
      v.string(),
      v.description('Target Language that the vendors invited for'),
    ),
  }),
)

export type InvitedVendorsByLanguageSchema = v.InferOutput<typeof InvitedVendorsByLanguageSchema>

export const LanguageSchema = v.partial(v.object({ code: v.string(), name: v.string() }))

export type LanguageSchema = v.InferOutput<typeof LanguageSchema>

export const LanguagePairsReportSchema = v.partial(
  v.object({
    meta: PagingMetaSchema,
    report: v.array(
      v.partial(
        v.object({
          language_pair: v.partial(
            v.object({ source_language: v.string(), target_language: v.string() }),
          ),
          spending: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          word_count: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
  }),
)

export type LanguagePairsReportSchema = v.InferOutput<typeof LanguagePairsReportSchema>

export const ListOrderTypeSchema = v.picklist(['asc', 'desc'])

export type ListOrderTypeSchema = v.InferOutput<typeof ListOrderTypeSchema>

export const LocationUpdateContentSchema = v.object({
  lat: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Latitude of location'),
  ),
  lon: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Longitude of location'),
  ),
  timestamp: v.optional(v.pipe(v.number(), v.integer())),
})

export type LocationUpdateContentSchema = v.InferOutput<typeof LocationUpdateContentSchema>

export const MachineTranslatedStringsSchema = v.partial(
  v.object({ cost: MonetarySchema, strings: v.array(ClientStringWithTranslationsSchema) }),
)

export type MachineTranslatedStringsSchema = v.InferOutput<typeof MachineTranslatedStringsSchema>

export const NewProjectSchema = v.partial(
  v.object({
    callback_url: v.pipe(
      v.string(),
      v.description(
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      ),
    ),
    coupon_code: v.pipe(v.string(), v.description('Coupon code to redeem')),
    custom: v.pipe(
      v.array(v.string()),
      v.description(
        'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
      ),
    ),
    'documents[]': v.pipe(
      v.file(),
      v.description(
        'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
      ),
    ),
    'glossaries[]': v.pipe(
      v.file(),
      v.description('Optional. Only one glossary is supported at the moment.'),
    ),
    source_language: v.string(),
    'styleguides[]': v.pipe(
      v.file(),
      v.description(
        'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
      ),
    ),
    'target_languages[]': v.array(v.string()),
  }),
)

export type NewProjectSchema = v.InferOutput<typeof NewProjectSchema>

export const NewSalesActivitySchema = v.partial(
  v.object({
    subject: v.string(),
    timestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.pipe(v.string(), v.description('Activity Type')),
  }),
)

export type NewSalesActivitySchema = v.InferOutput<typeof NewSalesActivitySchema>

export const NotificationSubscriptionSchema = v.object({
  device: v.optional(
    v.picklist([
      'iOS',
      'Android',
      'Chrome',
      'Firefox',
      'Safari',
      'Edge',
      'Amazon',
      'WindowsPhone',
      'Windows',
      'MacOS',
    ]),
  ),
  endpoint: v.optional(v.pipe(v.string(), v.description('OneSignal calls this "player ID".'))),
  type: v.optional(v.literal('OneSignal'), 'OneSignal'),
})

export type NotificationSubscriptionSchema = v.InferOutput<typeof NotificationSubscriptionSchema>

export const OperationStatusEnumSchema = v.optional(v.picklist(['success', 'error']), 'success')

export type OperationStatusEnumSchema = v.InferOutput<typeof OperationStatusEnumSchema>

export const OperationStatusSchema = v.partial(v.object({ status: OperationStatusEnumSchema }))

export type OperationStatusSchema = v.InferOutput<typeof OperationStatusSchema>

export const PackageStatusEnumSchema = v.pipe(
  v.picklist(['started', 'packaging', 'completed']),
  v.description(
    "The status of translation packaging. Possible values are 'started', 'packaging', 'completed'. When completed, you can make a /download call to download the last translation package.",
  ),
)

export type PackageStatusEnumSchema = v.InferOutput<typeof PackageStatusEnumSchema>

export const PackageStatusSchema = v.partial(v.object({ status: PackageStatusEnumSchema }))

export type PackageStatusSchema = v.InferOutput<typeof PackageStatusSchema>

export const PackageSchema = v.intersect([
  PackageStatusSchema,
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'This is the unique package tracking key. You can use this key to track the current progress of the translation packaging with /package/check call.',
        ),
      ),
    }),
  ),
])

export type PackageSchema = v.InferOutput<typeof PackageSchema>

export const PamMessageSchema = v.partial(
  v.object({
    message: v.pipe(v.string(), v.description('the message to be sent')),
    recipients: v.pipe(v.array(v.string()), v.description('name of the recipients in the channel')),
    slots: v.pipe(v.array(v.string()), v.description('contexts for next message')),
    thread_id: v.pipe(v.string(), v.description('id of the thread')),
    thread_key: v.pipe(v.string(), v.description('the key for thread_id default is project')),
  }),
)

export type PamMessageSchema = v.InferOutput<typeof PamMessageSchema>

export const PasswordUpdateContentSchema = v.partial(
  v.object({ password: v.pipe(v.string(), v.description('New Password')) }),
)

export type PasswordUpdateContentSchema = v.InferOutput<typeof PasswordUpdateContentSchema>

export const PaymentInfoSchema = v.partial(
  v.object({
    billing: BillingAddressSchema,
    card: CreditCardSchema,
    cards: v.array(CreditCardSchema),
    corporate: v.partial(
      v.object({
        allow_api_invoicing: v.boolean(),
        allow_payment_code: v.boolean(),
        auto_charge: v.boolean(),
        billing: BillingAddressSchema,
        card: CreditCardSchema,
        contact_email_address: v.string(),
        payment_code: v.string(),
      }),
    ),
    shared_card: CreditCardSchema,
  }),
)

export type PaymentInfoSchema = v.InferOutput<typeof PaymentInfoSchema>

export const PermissionSchema = v.string()

export type PermissionSchema = v.InferOutput<typeof PermissionSchema>

export const PermissionListSchema = v.partial(
  v.object({ meta: PagingMetaSchema, permissions: v.array(PermissionSchema) }),
)

export type PermissionListSchema = v.InferOutput<typeof PermissionListSchema>

export const PopularLanguagePairsSchema = v.partial(
  v.object({ pairs: v.array(LanguagePairSchema) }),
)

export type PopularLanguagePairsSchema = v.InferOutput<typeof PopularLanguagePairsSchema>

export const ProfilePictureUploadSchema = v.object({
  profile_picture: v.pipe(
    v.file(),
    v.description('Profile picture file contents. Accepted extensions are png, jpg.'),
  ),
})

export type ProfilePictureUploadSchema = v.InferOutput<typeof ProfilePictureUploadSchema>

export const ProjectCompletionReportSchema = v.partial(
  v.object({
    admin_user_id: v.pipe(v.number(), v.description("Assigned admin's user id")),
    completion_report_data: v.array(InvitedVendorsByLanguageSchema),
    id: v.pipe(v.number(), v.description('internal id of the project')),
    quote_id: v.pipe(v.number(), v.description('quote id of the project')),
  }),
)

export type ProjectCompletionReportSchema = v.InferOutput<typeof ProjectCompletionReportSchema>

export const ProjectIdSchema = v.partial(
  v.object({
    'internal-id': v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    'public-id': v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ProjectIdSchema = v.InferOutput<typeof ProjectIdSchema>

export const ProjectInSearchSchema = v.intersect([
  ProjectSchema,
  v.partial(v.object({ search_result_reason: v.string() })),
])

export type ProjectInSearchSchema = v.InferOutput<typeof ProjectInSearchSchema>

export const ProjectLaunchResponseEnumSchema = v.literal('started')

export type ProjectLaunchResponseEnumSchema = v.InferOutput<typeof ProjectLaunchResponseEnumSchema>

export const ProjectLaunchResponseSchema = v.partial(
  v.object({ status: ProjectLaunchResponseEnumSchema }),
)

export type ProjectLaunchResponseSchema = v.InferOutput<typeof ProjectLaunchResponseSchema>

export const ProjectListSchema = v.partial(
  v.object({ meta: PagingMetaSchema, projects: v.array(ProjectSchema) }),
)

export type ProjectListSchema = v.InferOutput<typeof ProjectListSchema>

export const ProjectPaymentSchema = v.partial(
  v.object({
    bin: v.pipe(
      v.string(),
      v.description(
        'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
      ),
    ),
    budget_code: v.pipe(
      v.string(),
      v.description('Optional with corporate accounts. Not available for others.'),
    ),
    card_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
      ),
    ),
    payment_code: v.pipe(
      v.string(),
      v.description('Optional. `corporate` payment method requires this.s'),
    ),
    payment_method: v.pipe(
      v.picklist(['corporate', 'client', 'app', 'credit', 'corporate_card']),
      v.description(
        "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
      ),
    ),
    stripe_token: v.pipe(
      v.string(),
      v.description(
        'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
      ),
    ),
  }),
)

export type ProjectPaymentSchema = v.InferOutput<typeof ProjectPaymentSchema>

export const ProjectUpdateSchema = v.partial(
  v.object({
    callback_url: v.pipe(
      v.string(),
      v.description(
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      ),
    ),
    coupon_code: v.pipe(v.string(), v.description('Coupon code to redeem')),
    custom: v.pipe(
      v.array(v.string()),
      v.description(
        'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
      ),
    ),
    source_language: v.string(),
    'target_languages[]': v.array(v.string()),
  }),
)

export type ProjectUpdateSchema = v.InferOutput<typeof ProjectUpdateSchema>

export const QaEntrySchema = v.partial(
  v.object({
    category: v.string(),
    comment: v.string(),
    docId: v.string(),
    editorLink: v.string(),
    end: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    inSource: v.boolean(),
    isCurrent: v.boolean(),
    module: v.string(),
    projectId: SimpleModelSchema,
    severity: v.string(),
    source: v.string(),
    sourceLanguage: SimpleModelSchema,
    start: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    state: v.string(),
    targetLanguage: SimpleModelSchema,
    translation: v.string(),
    uniqueKey: v.string(),
    vendor: SimpleModelSchema,
  }),
)

export type QaEntrySchema = v.InferOutput<typeof QaEntrySchema>

export const QaFilterSchema = v.partial(
  v.object({
    budget_codes: v.array(v.string()),
    categories: v.array(v.string()),
    clients: v.array(v.number()),
    date_from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    date_to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    documents: v.array(v.number()),
    projects: v.array(v.number()),
    severities: v.array(v.string()),
    source_languages: v.array(v.string()),
    subjects: v.array(v.string()),
    target_languages: v.array(v.string()),
    vendors: v.array(v.number()),
  }),
)

export type QaFilterSchema = v.InferOutput<typeof QaFilterSchema>

export const QaWarningsSchema = v.partial(v.object({ report: v.array(QaEntrySchema) }))

export type QaWarningsSchema = v.InferOutput<typeof QaWarningsSchema>

export const RegeneratePreviewResponseSchema = v.partial(
  v.object({ link: HrefSchema, source: v.string() }),
)

export type RegeneratePreviewResponseSchema = v.InferOutput<typeof RegeneratePreviewResponseSchema>

export const ReportContentSchema = v.partial(
  v.object({
    activity_type: v.pipe(v.string(), v.description('Activity Type')),
    message: v.pipe(v.string(), v.description('Report Message')),
  }),
)

export type ReportContentSchema = v.InferOutput<typeof ReportContentSchema>

export const ReportFilterSchema = v.partial(
  v.object({
    budget_code: v.pipe(
      v.string(),
      v.description('budget code filter. valid for corporate accounts only.'),
    ),
    date_from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    date_to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    source_languages: v.pipe(v.array(v.string()), v.description('List of source language codes.')),
    target_languages: v.pipe(v.array(v.string()), v.description('List of target language codes.')),
    users: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('List of corporate user IDs. Valid for corporate accounts only.'),
    ),
  }),
)

export type ReportFilterSchema = v.InferOutput<typeof ReportFilterSchema>

export const ResponsivitySchema = v.partial(
  v.object({
    invited: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    month: v.string(),
    notEntered: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    onlyEntered: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    score: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    week: v.string(),
    worked: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ResponsivitySchema = v.InferOutput<typeof ResponsivitySchema>

export const ResponsivityListSchema = v.partial(
  v.object({ links: LinksMetaSchema, responsivity: v.array(ResponsivitySchema) }),
)

export type ResponsivityListSchema = v.InferOutput<typeof ResponsivityListSchema>

export const SalesActivitySchema = v.partial(
  v.object({
    body: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('timestamp'),
    ),
    created_by: v.string(),
    type: v.string(),
  }),
)

export type SalesActivitySchema = v.InferOutput<typeof SalesActivitySchema>

export const SalesActivitiesSchema = v.partial(
  v.object({ activities: v.array(SalesActivitySchema) }),
)

export type SalesActivitiesSchema = v.InferOutput<typeof SalesActivitiesSchema>

export const SalesActivityTypeSchema = v.picklist(['EMAIL', 'NOTE', 'INCOMING_EMAIL', 'TASK'])

export type SalesActivityTypeSchema = v.InferOutput<typeof SalesActivityTypeSchema>

export const StringTranslationStateSchema = v.picklist(['Approved', 'Translated'])

export type StringTranslationStateSchema = v.InferOutput<typeof StringTranslationStateSchema>

export const StringInSearchSchema = v.partial(
  v.object({
    file_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    internal_project_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    last_updated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
    ),
    project_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    search_score: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    source: v.string(),
    status: StringTranslationStateSchema,
    string_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    target: v.string(),
    targets: v.array(v.string()),
    tm_name: v.string(),
    type: v.pipe(
      v.picklist(['LOCAL_PROJECT', 'IMPORTED_TM']),
      v.description(
        'String search result typ from ZNT. Options are LOCAL_PROJECT, IMPORTED_TM. Imported TM results should probably not be visible to end users.',
      ),
    ),
  }),
)

export type StringInSearchSchema = v.InferOutput<typeof StringInSearchSchema>

export const SearchEverywhereResultSchema = v.partial(
  v.object({
    meta: PagingMetaSchema,
    result: v.partial(
      v.object({
        documents: v.array(DocumentInSearchSchema),
        projects: v.array(ProjectInSearchSchema),
        strings: v.array(StringInSearchSchema),
      }),
    ),
  }),
)

export type SearchEverywhereResultSchema = v.InferOutput<typeof SearchEverywhereResultSchema>

export const SingleStringSchema = v.partial(
  v.object({
    content: v.pipe(v.string(), v.description('source string content')),
    file_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.string(),
  }),
)

export type SingleStringSchema = v.InferOutput<typeof SingleStringSchema>

export const VendorEarningStatsSchema = v.partial(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('total amount of USD that this user has earned in the platform so far.'),
    ),
  }),
)

export type VendorEarningStatsSchema = v.InferOutput<typeof VendorEarningStatsSchema>

export const VendorProjectStatsSchema = v.partial(
  v.object({
    invited: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'total number of projects that this user was invited to. TODO this key is to replace "total" key due to naming ambiguity.',
      ),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('total number of projects that this user was invited to.'),
    ),
    worked: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('total number of projects that this user actually worked on.'),
    ),
  }),
)

export type VendorProjectStatsSchema = v.InferOutput<typeof VendorProjectStatsSchema>

export const VendorWordStatsSchema = v.partial(
  v.object({
    approved: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('total number of words that this user has approved so far.'),
    ),
    translated: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('total number of words that this user has translated so far.'),
    ),
  }),
)

export type VendorWordStatsSchema = v.InferOutput<typeof VendorWordStatsSchema>

export const VendorStatsSchema = v.partial(
  v.object({
    earnings: VendorEarningStatsSchema,
    projects: VendorProjectStatsSchema,
    words: VendorWordStatsSchema,
  }),
)

export type VendorStatsSchema = v.InferOutput<typeof VendorStatsSchema>

export const StatsSchema = v.partial(
  v.object({ client: ClientStatsSchema, vendor: VendorStatsSchema }),
)

export type StatsSchema = v.InferOutput<typeof StatsSchema>

export const StringTranslationSchema = v.partial(
  v.object({
    content: v.pipe(v.string(), v.description('source string content')),
    id: v.string(),
    state: StringTranslationStateSchema,
  }),
)

export type StringTranslationSchema = v.InferOutput<typeof StringTranslationSchema>

export const StringWithTranslationsSchema = v.intersect([
  SingleStringSchema,
  v.partial(v.object({ translations: v.record(v.string(), StringTranslationSchema) })),
])

export type StringWithTranslationsSchema = v.InferOutput<typeof StringWithTranslationsSchema>

export const StringListSchema = v.partial(
  v.object({ meta: PagingMetaSchema, translations: v.array(StringWithTranslationsSchema) }),
)

export type StringListSchema = v.InferOutput<typeof StringListSchema>

export const StyleGuideSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    links: DocumentLinksSchema,
    name: v.string(),
    uploaded_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch time'),
    ),
  }),
)

export type StyleGuideSchema = v.InferOutput<typeof StyleGuideSchema>

export const StyleGuideListSchema = v.partial(
  v.object({ meta: PagingMetaSchema, styleguides: v.array(StyleGuideSchema) }),
)

export type StyleGuideListSchema = v.InferOutput<typeof StyleGuideListSchema>

export const StyleGuideUploadRequestSchema = v.object({
  styleguides: v.pipe(
    v.file(),
    v.description(
      'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
    ),
  ),
})

export type StyleGuideUploadRequestSchema = v.InferOutput<typeof StyleGuideUploadRequestSchema>

export const SurveyAnswerSchema = v.partial(
  v.object({
    answer: v.string(),
    project_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    question_answer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    question_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SurveyAnswerSchema = v.InferOutput<typeof SurveyAnswerSchema>

export const SurveyAnswersSchema = v.partial(v.object({ answers: v.array(SurveyAnswerSchema) }))

export type SurveyAnswersSchema = v.InferOutput<typeof SurveyAnswersSchema>

export const SurveyQuestionSchema = v.partial(
  v.object({
    answers: v.array(SimpleModelSchema),
    question: v.partial(
      v.object({
        enabled: v.boolean(),
        format: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        question: v.string(),
        text: v.string(),
      }),
    ),
    question_answers: v.array(SimpleModelSchema),
  }),
)

export type SurveyQuestionSchema = v.InferOutput<typeof SurveyQuestionSchema>

export const SurveyQuestionsSchema = v.array(SurveyQuestionSchema)

export type SurveyQuestionsSchema = v.InferOutput<typeof SurveyQuestionsSchema>

export const SuspendUserRequestSchema = v.partial(
  v.object({ reason: v.pipe(v.string(), v.description('Suspension reason for vendor')) }),
)

export type SuspendUserRequestSchema = v.InferOutput<typeof SuspendUserRequestSchema>

export const TokenSchema = v.partial(
  v.object({
    access_token: v.string(),
    expires_in: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    refresh_token: v.string(),
    scope: v.string(),
    token_type: v.string(),
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type TokenSchema = v.InferOutput<typeof TokenSchema>

export const TokenErrorSchema = v.intersect([
  ErrorSchema,
  v.partial(
    v.object({
      account_status: v.picklist([
        'registered',
        'email_confirmed',
        'deleted',
        'suspended',
        'rejected',
        'approved',
        'resume',
        'webinar',
        'course',
      ]),
    }),
  ),
])

export type TokenErrorSchema = v.InferOutput<typeof TokenErrorSchema>

export const TokenRequestSchema = v.object({
  grant_type: v.pipe(
    v.string(),
    v.description(
      "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
    ),
  ),
  password: v.optional(
    v.pipe(v.string(), v.description('MW Account password (to be used in password grant type)')),
  ),
  refresh_token: v.optional(
    v.pipe(v.string(), v.description('Refresh token value for refresh token flow.')),
  ),
  scope: v.pipe(
    v.string(),
    v.description("Authorization scope. Use 'privileged' for private endpoints."),
  ),
  user_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Value for user_id grant type flow.'),
    ),
  ),
  username: v.optional(
    v.pipe(v.string(), v.description('MW Account email (to be used in password grant type)')),
  ),
})

export type TokenRequestSchema = v.InferOutput<typeof TokenRequestSchema>

export const TranslationMemoryUnitSchema = v.partial(
  v.object({
    sourceLanguage: v.string(),
    sourceText: v.string(),
    targetLanguage: v.string(),
    targetText: v.string(),
  }),
)

export type TranslationMemoryUnitSchema = v.InferOutput<typeof TranslationMemoryUnitSchema>

export const UpdatePaymentInfoSchema = v.intersect([
  AddressSchema,
  v.partial(
    v.object({
      bin: v.string(),
      save_as_corporate_primary: v.boolean(),
      share_with_corporate_users: v.boolean(),
      stripeToken: v.string(),
    }),
  ),
])

export type UpdatePaymentInfoSchema = v.InferOutput<typeof UpdatePaymentInfoSchema>

export const UseAsDraftPayloadSchema = v.partial(
  v.object({
    fromFileId: v.number(),
    fromManualTranslationFileId: v.number(),
    toManualTranslationFileId: v.number(),
  }),
)

export type UseAsDraftPayloadSchema = v.InferOutput<typeof UseAsDraftPayloadSchema>

export const UseAsRegularPayloadSchema = v.partial(
  v.object({
    allowOriginalFilePreview: v.boolean(),
    allowReviewInManualEditor: v.boolean(),
    disableInvitations: v.boolean(),
    fromManualTranslationFileId: v.number(),
    hideNumbers: v.boolean(),
    recreate: v.boolean(),
  }),
)

export type UseAsRegularPayloadSchema = v.InferOutput<typeof UseAsRegularPayloadSchema>

export const UserGroupListSchema = v.partial(
  v.object({ meta: PagingMetaSchema, user_groups: v.array(UserGroupSchema) }),
)

export type UserGroupListSchema = v.InferOutput<typeof UserGroupListSchema>

export const UserListSchema = v.partial(
  v.object({ meta: PagingMetaSchema, users: v.array(UserSchema) }),
)

export type UserListSchema = v.InferOutput<typeof UserListSchema>

export const UserUpdateContentSchema = v.intersect([
  AddressSchema,
  v.partial(
    v.object({
      birthday: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      email: v.pipe(v.string(), v.description('Optional. User e-mail.')),
      first_name: v.pipe(v.string(), v.description('Optional. User first name.')),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Optional. ID of the user being updated.'),
      ),
      last_name: v.pipe(v.string(), v.description('Optional. User last name.')),
      notifications: v.pipe(
        v.partial(
          v.object({
            phone_number: v.pipe(v.string(), v.description('User phone number')),
            sms_enabled: v.pipe(v.boolean(), v.description('User sms notification setting')),
          }),
        ),
        v.description('Notification settings'),
      ),
      notify: v.pipe(
        v.boolean(),
        v.description(
          'Notify new user account creation with login information and MotaWord introduction.',
        ),
      ),
      paypal_email: v.pipe(v.string(), v.description('Optional. Vendor paypal e-mail')),
      require_1099: v.pipe(
        v.boolean(),
        v.description('Optional. Whether this vendor requires 1099 form in US for their earnings.'),
      ),
      user_groups: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('A list of user group IDs'),
      ),
    }),
  ),
])

export type UserUpdateContentSchema = v.InferOutput<typeof UserUpdateContentSchema>

export const UsersReportSchema = v.partial(
  v.object({
    meta: PagingMetaSchema,
    report: v.array(
      v.partial(
        v.object({
          currency: v.string(),
          spending: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          user: UserSchema,
          word_count: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
  }),
)

export type UsersReportSchema = v.InferOutput<typeof UsersReportSchema>

export const VendorWithNeedsSchema = v.partial(
  v.object({
    matchedNeeds: v.array(FileNeedsVendorSchema),
    userId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type VendorWithNeedsSchema = v.InferOutput<typeof VendorWithNeedsSchema>

export const VendorInvitationListSchema = v.partial(
  v.object({ vendors: v.array(VendorWithNeedsSchema) }),
)

export type VendorInvitationListSchema = v.InferOutput<typeof VendorInvitationListSchema>

export const VendorTagSchema = v.partial(v.object({ color: v.string(), name: v.string() }))

export type VendorTagSchema = v.InferOutput<typeof VendorTagSchema>

export const WebhookSchema = v.partial(
  v.object({
    callback_url: v.pipe(
      v.string(),
      v.description(
        "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      ),
    ),
  }),
)

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>
