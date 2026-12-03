import * as v from 'valibot'

export const LanguagePackSchema = v.partial(
  v.object({
    data: v.pipe(
      v.pipe(
        v.partial(v.looseObject({ '_.code': v.string(), '_.name': v.string() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['_.code', '_.name'].includes(key) || v.safeParse(v.string(), value).success,
          ),
        ),
      ),
      v.description(
        'Translation keys and localized strings. See i18n/en.json for the current keys.',
      ),
    ),
  }),
)

export type LanguagePackSchema = v.InferOutput<typeof LanguagePackSchema>

export const ServerConfigSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        messengers: v.array(v.string()),
        langs: v.array(v.partial(v.object({ code: v.string(), name: v.string() }))),
        lang: v.string(),
        update: v.string(),
        needs_restart: v.boolean(),
        version: v.string(),
      }),
    ),
  }),
)

export type ServerConfigSchema = v.InferOutput<typeof ServerConfigSchema>

export const DashboardChartSchema = v.partial(
  v.object({
    link_clicks: v.array(
      v.partial(v.object({ count: v.pipe(v.number(), v.integer()), date: v.string() })),
    ),
    campaign_views: v.array(
      v.partial(v.object({ count: v.pipe(v.number(), v.integer()), date: v.string() })),
    ),
  }),
)

export type DashboardChartSchema = v.InferOutput<typeof DashboardChartSchema>

export const DashboardCountSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        subscribers: v.partial(
          v.object({
            total: v.pipe(v.number(), v.integer()),
            blocklisted: v.object({}),
            orphans: v.pipe(v.number(), v.integer()),
          }),
        ),
        lists: v.partial(
          v.object({
            total: v.pipe(v.number(), v.integer()),
            private: v.pipe(v.number(), v.integer()),
            public: v.pipe(v.number(), v.integer()),
            optin_single: v.pipe(v.number(), v.integer()),
            optin_double: v.pipe(v.number(), v.integer()),
          }),
        ),
        campaigns: v.partial(
          v.object({
            total: v.pipe(v.number(), v.integer()),
            by_status: v.partial(v.object({ draft: v.pipe(v.number(), v.integer()) })),
          }),
        ),
        messages: v.pipe(v.number(), v.integer()),
      }),
    ),
  }),
)

export type DashboardCountSchema = v.InferOutput<typeof DashboardCountSchema>

export const SMTPSettingsSchema = v.partial(
  v.object({
    uuid: v.string(),
    enabled: v.boolean(),
    host: v.string(),
    hello_hostname: v.string(),
    port: v.pipe(v.number(), v.integer()),
    auth_protocol: v.string(),
    username: v.string(),
    email_headers: v.array(v.object({})),
    max_conns: v.pipe(v.number(), v.integer()),
    max_msg_retries: v.pipe(v.number(), v.integer()),
    idle_timeout: v.string(),
    wait_timeout: v.string(),
    tls_type: v.string(),
    tls_skip_verify: v.boolean(),
  }),
)

export type SMTPSettingsSchema = v.InferOutput<typeof SMTPSettingsSchema>

export const SMTPTestSchema = v.partial(
  v.object({
    uuid: v.string(),
    enabled: v.boolean(),
    host: v.string(),
    hello_hostname: v.string(),
    port: v.pipe(v.number(), v.integer()),
    auth_protocol: v.string(),
    username: v.string(),
    email_headers: v.array(v.object({})),
    max_conns: v.pipe(v.number(), v.integer()),
    max_msg_retries: v.pipe(v.number(), v.integer()),
    idle_timeout: v.string(),
    wait_timeout: v.string(),
    tls_type: v.string(),
    tls_skip_verify: v.boolean(),
    strEmailHeaders: v.string(),
    password: v.string(),
    email: v.string(),
  }),
)

export type SMTPTestSchema = v.InferOutput<typeof SMTPTestSchema>

export const MailBoxBouncesSchema = v.partial(
  v.object({
    uuid: v.string(),
    enabled: v.boolean(),
    type: v.string(),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    auth_protocol: v.string(),
    return_path: v.string(),
    username: v.string(),
    tls_enabled: v.boolean(),
    tls_skip_verify: v.boolean(),
    scan_interval: v.string(),
  }),
)

export type MailBoxBouncesSchema = v.InferOutput<typeof MailBoxBouncesSchema>

export const SettingsSchema = v.object({
  'app.site_name': v.optional(v.string()),
  'app.root_url': v.optional(v.string()),
  'app.logo_url': v.optional(v.string()),
  'app.favicon_url': v.optional(v.string()),
  'app.from_email': v.optional(
    v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(2000))), v.minLength(1), v.maxLength(100)),
      v.description(
        'Sender addresses. The first must be a literal email address and is the default for campaigns and system emails.',
      ),
    ),
  ),
  'app.notify_emails': v.optional(v.array(v.string())),
  'app.enable_public_subscription_page': v.optional(v.boolean()),
  'app.enable_public_subscription_api': v.optional(v.boolean(), false),
  'app.enable_public_archive': v.optional(v.boolean()),
  'app.send_optin_confirmation': v.optional(v.boolean()),
  'app.check_updates': v.optional(v.boolean()),
  'app.lang': v.optional(v.string()),
  'app.batch_size': v.optional(v.pipe(v.number(), v.integer())),
  'app.concurrency': v.optional(v.pipe(v.number(), v.integer())),
  'app.max_send_errors': v.optional(v.pipe(v.number(), v.integer())),
  'app.message_rate': v.optional(v.pipe(v.number(), v.integer())),
  'app.message_sliding_window': v.optional(v.boolean()),
  'app.message_sliding_window_duration': v.optional(v.string()),
  'app.message_sliding_window_rate': v.optional(v.pipe(v.number(), v.integer())),
  'privacy.individual_tracking': v.optional(v.boolean()),
  'privacy.unsubscribe_header': v.optional(v.boolean()),
  'privacy.allow_blocklist': v.optional(v.boolean()),
  'privacy.allow_preferences': v.optional(v.boolean()),
  'privacy.allow_export': v.optional(v.boolean()),
  'privacy.allow_wipe': v.optional(v.boolean()),
  'privacy.exportable': v.optional(v.array(v.string())),
  'privacy.domain_blocklist': v.optional(v.array(v.object({}))),
  'upload.max_file_size': v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9007199254740991n),
      ),
      25000n,
    ),
    v.description('Maximum size of each uploaded file in KB (1024 bytes).'),
  ),
  'upload.provider': v.optional(v.string()),
  'upload.filesystem': v.optional(
    v.partial(v.object({ upload_path: v.string(), upload_uri: v.string() })),
  ),
  'upload.s3': v.optional(
    v.partial(
      v.object({
        url: v.string(),
        public_url: v.string(),
        aws_access_key_id: v.string(),
        aws_secret_access_key: v.string(),
        aws_default_region: v.string(),
        bucket: v.string(),
        bucket_domain: v.string(),
        bucket_path: v.string(),
        bucket_type: v.string(),
        expiry: v.string(),
      }),
    ),
  ),
  smtp: v.optional(v.array(SMTPSettingsSchema)),
  messengers: v.optional(v.array(v.object({}))),
  'bounce.enabled': v.optional(v.boolean()),
  'bounce.webhooks_enabled': v.optional(v.boolean()),
  'bounce.count': v.optional(v.pipe(v.number(), v.integer())),
  'bounce.action': v.optional(v.string()),
  'bounce.ses': v.optional(
    v.partial(v.object({ enabled: v.boolean(), topic_arns: v.array(v.string()) })),
  ),
  'bounce.azure': v.optional(
    v.partial(
      v.object({
        enabled: v.boolean(),
        shared_secret: v.string(),
        shared_secret_header: v.string(),
      }),
    ),
  ),
  'bounce.sendgrid': v.optional(v.partial(v.object({ enabled: v.boolean(), key: v.string() }))),
  'bounce.forwardemail': v.optional(v.partial(v.object({ enabled: v.boolean(), key: v.string() }))),
  'bounce.postmark': v.optional(
    v.partial(v.object({ enabled: v.boolean(), username: v.string(), password: v.string() })),
  ),
  'bounce.lettermint': v.optional(v.partial(v.object({ enabled: v.boolean(), key: v.string() }))),
  'bounce.mailboxes': v.optional(v.array(MailBoxBouncesSchema)),
  'appearance.admin.custom_css': v.optional(v.string()),
  'appearance.admin.custom_js': v.optional(v.string()),
  'appearance.public.custom_css': v.optional(v.string()),
  'appearance.public.custom_js': v.optional(v.string()),
})

export type SettingsSchema = v.InferOutput<typeof SettingsSchema>

export const SubscriberProfileSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    uuid: v.string(),
    email: v.string(),
    name: v.string(),
    attribs: v.any(),
    status: v.string(),
    created_at: v.string(),
    updated_at: v.string(),
  }),
)

export type SubscriberProfileSchema = v.InferOutput<typeof SubscriberProfileSchema>

export const SubscriptionsSchema = v.partial(
  v.object({
    subscription_status: v.string(),
    name: v.string(),
    type: v.string(),
    created_at: v.string(),
  }),
)

export type SubscriptionsSchema = v.InferOutput<typeof SubscriptionsSchema>

export const SubscriberDataSchema = v.partial(
  v.object({
    email: v.string(),
    profile: v.array(SubscriberProfileSchema),
    subscriptions: v.array(SubscriptionsSchema),
    campaign_views: v.array(v.object({})),
    link_clicks: v.array(v.object({})),
  }),
)

export type SubscriberDataSchema = v.InferOutput<typeof SubscriberDataSchema>

export const SubscriberSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    created_at: v.string(),
    updated_at: v.string(),
    uuid: v.string(),
    email: v.string(),
    name: v.string(),
    attribs: v.any(),
    status: v.string(),
    lists: v.array(
      v.partial(
        v.object({
          subscription_status: v.string(),
          id: v.pipe(v.number(), v.integer()),
          uuid: v.string(),
          name: v.string(),
          type: v.string(),
          tags: v.array(v.string()),
          created_at: v.string(),
          updated_at: v.string(),
        }),
      ),
    ),
  }),
)

export type SubscriberSchema = v.InferOutput<typeof SubscriberSchema>

export const NewSubscriberSchema = v.partial(
  v.object({
    email: v.string(),
    name: v.string(),
    status: v.string(),
    lists: v.array(v.pipe(v.number(), v.integer())),
    list_uuids: v.array(v.string()),
    preconfirm_subscriptions: v.boolean(),
    attribs: v.any(),
  }),
)

export type NewSubscriberSchema = v.InferOutput<typeof NewSubscriberSchema>

export const UpdateSubscriberSchema = v.partial(
  v.object({
    email: v.string(),
    name: v.string(),
    status: v.string(),
    lists: v.array(v.pipe(v.number(), v.integer())),
    list_uuids: v.array(v.string()),
    preconfirm_subscriptions: v.boolean(),
    attribs: v.any(),
  }),
)

export type UpdateSubscriberSchema = v.InferOutput<typeof UpdateSubscriberSchema>

export const SubscriberQueryRequestSchema = v.partial(
  v.object({
    query: v.string(),
    ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('The ids of the subscribers to be modified.'),
    ),
    action: v.pipe(
      v.picklist(['add', 'remove', 'unsubscribe']),
      v.description('Whether to add, remove, or unsubscribe the users.'),
    ),
    target_list_ids: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ids of the lists to be modified.'),
    ),
    status: v.pipe(
      v.picklist(['confirmed', 'unconfirmed', 'unsubscribed']),
      v.description('confirmed, unconfirmed, or unsubscribed status.'),
    ),
  }),
)

export type SubscriberQueryRequestSchema = v.InferOutput<typeof SubscriberQueryRequestSchema>

export const BounceSchema = v.partial(
  v.object({
    results: v.array(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          type: v.string(),
          source: v.string(),
          meta: v.object({}),
          created_at: v.string(),
          email: v.string(),
          subscriber_uuid: v.string(),
          subscriber_id: v.pipe(v.number(), v.integer()),
          campaign: v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() })),
          campaign_uuid: v.string(),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  }),
)

export type BounceSchema = v.InferOutput<typeof BounceSchema>

export const ListSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    created_at: v.string(),
    updated_at: v.string(),
    uuid: v.string(),
    name: v.string(),
    type: v.string(),
    optin: v.string(),
    tags: v.array(v.string()),
    subscriber_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
  }),
)

export type ListSchema = v.InferOutput<typeof ListSchema>

export const NewListSchema = v.partial(
  v.object({
    name: v.string(),
    type: v.picklist(['public', 'private']),
    optin: v.picklist(['single', 'double']),
    tags: v.array(v.string()),
    description: v.string(),
  }),
)

export type NewListSchema = v.InferOutput<typeof NewListSchema>

export const ImportStatusSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        name: v.string(),
        total: v.pipe(v.number(), v.integer()),
        imported: v.pipe(v.number(), v.integer()),
        status: v.string(),
      }),
    ),
  }),
)

export type ImportStatusSchema = v.InferOutput<typeof ImportStatusSchema>

export const CampaignSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    created_at: v.string(),
    updated_at: v.string(),
    CampaignID: v.pipe(v.number(), v.integer()),
    views: v.pipe(v.number(), v.integer()),
    clicks: v.pipe(v.number(), v.integer()),
    lists: v.array(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }))),
    started_at: v.string(),
    to_send: v.pipe(v.number(), v.integer()),
    sent: v.pipe(v.number(), v.integer()),
    uuid: v.string(),
    type: v.picklist(['regular', 'optin']),
    name: v.string(),
    subject: v.string(),
    from_email: v.string(),
    body: v.string(),
    send_at: v.string(),
    status: v.string(),
    content_type: v.picklist(['richtext', 'html', 'markdown', 'plain']),
    tags: v.array(v.string()),
    template_id: v.pipe(v.number(), v.integer()),
    messenger: v.string(),
  }),
)

export type CampaignSchema = v.InferOutput<typeof CampaignSchema>

export const CampaignContentRequestSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    created_at: v.string(),
    updated_at: v.string(),
    CampaignID: v.pipe(v.number(), v.integer()),
    views: v.pipe(v.number(), v.integer()),
    clicks: v.pipe(v.number(), v.integer()),
    lists: v.array(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }))),
    started_at: v.string(),
    to_send: v.pipe(v.number(), v.integer()),
    sent: v.pipe(v.number(), v.integer()),
    uuid: v.string(),
    type: v.picklist(['regular', 'optin']),
    name: v.string(),
    subject: v.string(),
    from_email: v.string(),
    body: v.string(),
    send_at: v.string(),
    status: v.string(),
    content_type: v.picklist(['richtext', 'html', 'markdown', 'plain']),
    tags: v.array(v.string()),
    template_id: v.pipe(v.number(), v.integer()),
    messenger: v.string(),
    from: v.string(),
    to: v.string(),
  }),
)

export type CampaignContentRequestSchema = v.InferOutput<typeof CampaignContentRequestSchema>

export const CampaignRequestSchema = v.partial(
  v.object({
    name: v.string(),
    subject: v.string(),
    lists: v.array(v.number()),
    from_email: v.string(),
    content_type: v.string(),
    messenger: v.string(),
    type: v.string(),
    tags: v.array(v.string()),
    send_later: v.boolean(),
    send_at: v.partial(v.object({ headers: v.array(v.object({})), template_id: v.number() })),
  }),
)

export type CampaignRequestSchema = v.InferOutput<typeof CampaignRequestSchema>

export const CampaignUpdateSchema = v.partial(
  v.object({
    name: v.string(),
    subject: v.string(),
    lists: v.array(v.pipe(v.number(), v.integer())),
    from_email: v.string(),
    messenger: v.string(),
    type: v.string(),
    tags: v.array(v.string()),
    send_later: v.boolean(),
    send_at: v.object({}),
    headers: v.array(v.object({})),
    template_id: v.pipe(v.number(), v.integer()),
    content_type: v.string(),
    body: v.string(),
    altbody: v.string(),
    archive: v.boolean(),
    archive_template_id: v.pipe(v.number(), v.integer()),
    archive_meta: v.object({}),
  }),
)

export type CampaignUpdateSchema = v.InferOutput<typeof CampaignUpdateSchema>

export const CampaignStatsSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    status: v.string(),
    to_send: v.pipe(v.number(), v.integer()),
    sent: v.pipe(v.number(), v.integer()),
    started_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    rate: v.pipe(v.number(), v.integer()),
    net_rate: v.pipe(v.number(), v.integer()),
  }),
)

export type CampaignStatsSchema = v.InferOutput<typeof CampaignStatsSchema>

export const CampaignAnalyticsCountSchema = v.partial(
  v.object({
    campaign_id: v.pipe(v.number(), v.integer()),
    count: v.pipe(v.number(), v.integer()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type CampaignAnalyticsCountSchema = v.InferOutput<typeof CampaignAnalyticsCountSchema>

export const MediaFileObjectSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    uuid: v.string(),
    filename: v.string(),
    content_type: v.string(),
    created_at: v.string(),
    thumb_url: v.string(),
    thumb_uri: v.string(),
    provider: v.string(),
    meta: v.object({}),
    url: v.string(),
    uri: v.string(),
  }),
)

export type MediaFileObjectSchema = v.InferOutput<typeof MediaFileObjectSchema>

export const TemplateSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    created_at: v.string(),
    updated_at: v.string(),
    name: v.string(),
    body: v.string(),
    body_source: v.string(),
    subject: v.string(),
    type: v.string(),
    is_default: v.boolean(),
  }),
)

export type TemplateSchema = v.InferOutput<typeof TemplateSchema>

export const NewTemplateSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the template')),
  type: v.pipe(
    v.picklist(['campaign', 'campaign_visual', 'tx']),
    v.description('Type of the template'),
  ),
  subject: v.optional(
    v.pipe(v.string(), v.description('Subject line for the template (only for tx)')),
  ),
  body_source: v.optional(
    v.pipe(
      v.string(),
      v.description('JSON source for the email-builder template (only for campaign_visual)'),
    ),
  ),
  body: v.pipe(v.string(), v.description('HTML body of the template')),
})

export type NewTemplateSchema = v.InferOutput<typeof NewTemplateSchema>

export const UpdateTemplateSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the template')),
    type: v.pipe(
      v.picklist(['campaign', 'campaign_visual', 'tx']),
      v.description('Type of the template'),
    ),
    subject: v.pipe(v.string(), v.description('Subject line for the template (only for tx)')),
    body_source: v.pipe(
      v.string(),
      v.description('JSON source for the email-builder template (only for campaign_visual)'),
    ),
    body: v.pipe(v.string(), v.description('HTML body of the template')),
  }),
)

export type UpdateTemplateSchema = v.InferOutput<typeof UpdateTemplateSchema>

export const TransactionalMessageSchema = v.partial(
  v.object({
    subscriber_email: v.string(),
    subscriber_id: v.pipe(v.number(), v.integer()),
    template_id: v.pipe(v.number(), v.integer()),
    from_email: v.string(),
    data: v.object({}),
    headers: v.array(v.object({})),
    messenger: v.string(),
    content_type: v.string(),
  }),
)

export type TransactionalMessageSchema = v.InferOutput<typeof TransactionalMessageSchema>
