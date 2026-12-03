import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BounceSchema,
  CampaignAnalyticsCountSchema,
  CampaignRequestSchema,
  CampaignSchema,
  CampaignStatsSchema,
  CampaignUpdateSchema,
  DashboardChartSchema,
  DashboardCountSchema,
  ImportStatusSchema,
  LanguagePackSchema,
  ListSchema,
  MediaFileObjectSchema,
  NewListSchema,
  NewSubscriberSchema,
  NewTemplateSchema,
  SMTPTestSchema,
  ServerConfigSchema,
  SettingsSchema,
  SubscriberDataSchema,
  SubscriberQueryRequestSchema,
  SubscriberSchema,
  TemplateSchema,
  TransactionalMessageSchema,
} from './components'

export const contract = {
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Miscellaneous'],
      description: 'healthcheck endpoint',
    })
    .output(v.partial(v.object({ data: v.boolean() }))),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Miscellaneous'],
      description: 'returns general server config.',
      successDescription: 'A server config object',
    })
    .output(v.partial(v.object({ data: ServerConfigSchema }))),
  getLangLang: oc
    .route({
      method: 'GET',
      path: '/lang/{lang}',
      tags: ['Miscellaneous'],
      description: 'returns the JSON language pack given the language code',
      successDescription: 'requested language pack',
    })
    .input(v.object({ lang: v.string() }))
    .output(v.partial(v.object({ data: LanguagePackSchema }))),
  getDashboardCharts: oc
    .route({
      method: 'GET',
      path: '/dashboard/charts',
      tags: ['Miscellaneous'],
      description: 'returns chart data points to render on the dashboard.',
      successDescription: 'chart data points',
    })
    .output(v.partial(v.object({ data: DashboardChartSchema }))),
  getDashboardCounts: oc
    .route({
      method: 'GET',
      path: '/dashboard/counts',
      tags: ['Miscellaneous'],
      description: 'returns stats counts to show on the dashboard',
      successDescription: 'stat counts',
    })
    .output(v.partial(v.object({ data: DashboardCountSchema }))),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      tags: ['Settings'],
      description: 'returns settings from DB',
      successDescription: 'settings object',
    })
    .output(v.partial(v.object({ data: SettingsSchema }))),
  putSettings: oc
    .route({
      method: 'PUT',
      path: '/settings',
      tags: ['Settings'],
      description: 'returns updated settings from the DB.',
      successDescription: 'updated settings object',
    })
    .input(SettingsSchema)
    .output(v.partial(v.object({ data: v.boolean() }))),
  postSettingsSmtpTest: oc
    .route({
      method: 'POST',
      path: '/settings/smtp/test',
      tags: ['Settings'],
      description: 'test smtp settings',
      successDescription: 'updated SMTP test settings',
    })
    .input(SMTPTestSchema)
    .output(v.partial(v.object({ data: v.boolean() }))),
  postAdminReload: oc
    .route({
      method: 'POST',
      path: '/admin/reload',
      tags: ['Admin'],
      description: 'restarts the app',
    })
    .output(v.partial(v.object({ data: v.boolean() }))),
  getLogs: oc
    .route({
      method: 'GET',
      path: '/logs',
      tags: ['Logs'],
      description: 'returns the log entries stored in the log buffer',
      successDescription: 'stored log entries',
    })
    .output(v.partial(v.object({ data: v.array(v.string()) }))),
  getSubscribers: oc
    .route({
      method: 'GET',
      path: '/subscribers',
      tags: ['Subscribers'],
      description: 'returns all subscribers.',
      successDescription: 'subscribers list',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
        ),
        query: v.optional(v.string()),
        order_by: v.optional(v.picklist(['name', 'status', 'created_at', 'updated_at'])),
        order: v.optional(v.picklist(['ASC', 'DESC'])),
        subscription_status: v.optional(v.string()),
        list_id: v.optional(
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
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              results: v.array(SubscriberSchema),
              query: v.string(),
              total: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              page: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    ),
  postSubscribers: oc
    .route({
      method: 'POST',
      path: '/subscribers',
      tags: ['Subscribers'],
      description: 'handles creation of new subscriber',
      successDescription: 'subscriber object',
    })
    .input(NewSubscriberSchema)
    .output(v.partial(v.object({ data: SubscriberSchema }))),
  deleteSubscribers: oc
    .route({
      method: 'DELETE',
      path: '/subscribers',
      tags: ['Subscribers'],
      description: 'handles subscribers deletion',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: v.boolean() }))),
  getSubscribersId: oc
    .route({
      method: 'GET',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'handles the retrieval of a single subscriber by ID.',
      successDescription: 'gets a single subscriber.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SubscriberSchema }))),
  putSubscribersId: oc
    .route({
      method: 'PUT',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'modify subscriber data',
      successDescription: 'returns updated subscriber.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        status: v.optional(v.string()),
        lists: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        list_uuids: v.optional(v.array(v.string())),
        preconfirm_subscriptions: v.optional(v.boolean()),
        attribs: v.optional(v.any()),
      }),
    )
    .output(v.partial(v.object({ data: SubscriberSchema }))),
  deleteSubscribersId: oc
    .route({
      method: 'DELETE',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'handles subscriber deletion based on id',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  putSubscribersLists: oc
    .route({
      method: 'PUT',
      path: '/subscribers/lists',
      tags: ['Subscribers'],
      description: 'handles bulk addition or removal of subscribers',
    })
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() }))),
  putSubscribersListsId: oc
    .route({
      method: 'PUT',
      path: '/subscribers/lists/{id}',
      tags: ['Subscribers'],
      description: 'handles bulk addition or removal of subscribers for a specified list id',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        query: v.optional(v.string()),
        ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('The ids of the subscribers to be modified.'),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['add', 'remove', 'unsubscribe']),
            v.description('Whether to add, remove, or unsubscribe the users.'),
          ),
        ),
        target_list_ids: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ids of the lists to be modified.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['confirmed', 'unconfirmed', 'unsubscribed']),
            v.description('confirmed, unconfirmed, or unsubscribed status.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  putSubscribersBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/blocklist',
      tags: ['Subscribers'],
      description: 'handles blocklisting of subscriber list',
    })
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() }))),
  putSubscribersIdBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/{id}/blocklist',
      tags: ['Subscribers'],
      description: 'handles the blocklisting of one or more subscribers.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        query: v.optional(v.string()),
        ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('The ids of the subscribers to be modified.'),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['add', 'remove', 'unsubscribe']),
            v.description('Whether to add, remove, or unsubscribe the users.'),
          ),
        ),
        target_list_ids: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ids of the lists to be modified.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['confirmed', 'unconfirmed', 'unsubscribed']),
            v.description('confirmed, unconfirmed, or unsubscribed status.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  getSubscribersIdExport: oc
    .route({
      method: 'GET',
      path: '/subscribers/{id}/export',
      tags: ['Subscribers'],
      description: "retrieves a subscriber's profile",
      successDescription: 'subscriber data object',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SubscriberDataSchema),
  getSubscribersIdBounces: oc
    .route({
      method: 'GET',
      path: '/subscribers/{id}/bounces',
      tags: ['Subscribers'],
      description: "retrieves a subscriber's bounce records",
      successDescription: 'list of bounce records of a subscriber',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BounceSchema) }))),
  deleteSubscribersIdBounces: oc
    .route({
      method: 'DELETE',
      path: '/subscribers/{id}/bounces',
      tags: ['Subscribers'],
      description: "deletes a subscriber's bounce records",
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  postSubscribersIdOptin: oc
    .route({
      method: 'POST',
      path: '/subscribers/{id}/optin',
      tags: ['Subscribers'],
      description: 'sends an optin confirmation e-mail to a subscriber.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  postSubscribersQueryDelete: oc
    .route({
      method: 'POST',
      path: '/subscribers/query/delete',
      tags: ['Subscribers'],
      description: 'bulk deletes based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() }))),
  putSubscribersQueryBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/query/blocklist',
      tags: ['Subscribers'],
      description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() }))),
  putSubscribersQueryLists: oc
    .route({
      method: 'PUT',
      path: '/subscribers/query/lists',
      tags: ['Subscribers'],
      description:
        'bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() }))),
  getBounces: oc
    .route({
      method: 'GET',
      path: '/bounces',
      tags: ['Bounces'],
      description: 'handles retrieval of bounce records.',
      successDescription: 'list of bounce records',
    })
    .input(
      v.object({
        campaign_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
        ),
        source: v.optional(v.string()),
        order_by: v.optional(v.picklist(['email', 'campaign_name', 'source', 'created_at'])),
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              results: v.array(BounceSchema),
              query: v.string(),
              total: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              page: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    ),
  deleteBounces: oc
    .route({
      method: 'DELETE',
      path: '/bounces',
      tags: ['Bounces'],
      description: 'handles deletion of bounce records.',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        id: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  getBouncesId: oc
    .route({
      method: 'GET',
      path: '/bounces/{id}',
      tags: ['Bounces'],
      description: 'handles retrieval of bounce record by id',
      successDescription: 'bounce object',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BounceSchema }))),
  deleteBouncesId: oc
    .route({
      method: 'DELETE',
      path: '/bounces/{id}',
      tags: ['Bounces'],
      description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  getLists: oc
    .route({
      method: 'GET',
      path: '/lists',
      tags: ['Lists'],
      description:
        'retrieves lists with additional metadata like subscriber counts. This may be slow.',
      successDescription: 'list of metadata',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
        ),
        query: v.optional(v.string()),
        order_by: v.optional(v.picklist(['name', 'status', 'created_at', 'updated_at'])),
        order: v.optional(v.picklist(['ASC', 'DESC'])),
        minimal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              results: v.array(ListSchema),
              total: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              page: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    ),
  postLists: oc
    .route({
      method: 'POST',
      path: '/lists',
      tags: ['Lists'],
      description: 'handles list creation',
      successDescription: 'updated list object',
    })
    .input(NewListSchema)
    .output(v.partial(v.object({ data: ListSchema }))),
  getListsListId: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}',
      tags: ['Lists'],
      description:
        'retrieves lists with additional metadata like subscriber counts. This may be slow.',
      successDescription: 'list object',
    })
    .input(
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ListSchema }))),
  putListsListId: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}',
      tags: ['Lists'],
      description: 'handles list modification',
      successDescription: 'updated list object',
    })
    .input(
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.optional(v.pipe(v.number(), v.integer())),
        created_at: v.optional(v.string()),
        updated_at: v.optional(v.string()),
        uuid: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        optin: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        subscriber_count: v.optional(v.pipe(v.number(), v.integer())),
        description: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: ListSchema }))),
  deleteListsListId: oc
    .route({
      method: 'DELETE',
      path: '/lists/{list_id}',
      tags: ['Lists'],
      description: 'handles list deletion, either a single one (ID in the URI), or a list.',
    })
    .input(
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  getImportSubscribers: oc
    .route({
      method: 'GET',
      path: '/import/subscribers',
      tags: ['Import'],
      description: 'returns import status.',
      successDescription: 'import status',
    })
    .output(v.partial(v.object({ data: ImportStatusSchema }))),
  postImportSubscribers: oc
    .route({
      method: 'POST',
      path: '/import/subscribers',
      tags: ['Import'],
      description:
        'handles the uploading and bulk importing of a ZIP file of one or more CSV files.',
      successDescription: 'updated import status',
    })
    .output(v.partial(v.object({ data: ImportStatusSchema }))),
  deleteImportSubscribers: oc
    .route({
      method: 'DELETE',
      path: '/import/subscribers',
      tags: ['Import'],
      description: 'sends a stop signal to the importer.',
      successDescription: 'response',
    })
    .output(v.partial(v.object({ data: ImportStatusSchema }))),
  getImportSubscribersLogs: oc
    .route({
      method: 'GET',
      path: '/import/subscribers/logs',
      tags: ['Import'],
      description: 'returns import logs from an ongoing import',
      successDescription: 'import statistics',
    })
    .output(v.partial(v.object({ data: v.string() }))),
  getCampaigns: oc
    .route({
      method: 'GET',
      path: '/campaigns',
      tags: ['Campaigns'],
      description: 'handles retrieval of campaigns',
      successDescription: 'list of campaigns',
    })
    .input(
      v.object({
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['scheduled', 'running', 'paused', 'cancelled'])),
          ),
        ),
        no_body: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order: v.optional(v.picklist(['ASC', 'DESC'])),
        order_by: v.optional(v.picklist(['name', 'status', 'created_at', 'updated_at'])),
        query: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              results: v.array(CampaignSchema),
              query: v.string(),
              total: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              page: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    ),
  postCampaigns: oc
    .route({
      method: 'POST',
      path: '/campaigns',
      tags: ['Campaigns'],
      description: 'handles campaign creation',
      successDescription: 'new campaign object',
    })
    .input(CampaignRequestSchema)
    .output(v.partial(v.object({ data: CampaignUpdateSchema }))),
  getCampaignsId: oc
    .route({
      method: 'GET',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'handles retrieval of campaigns.',
      successDescription: 'campaign object',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        no_body: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CampaignSchema }))),
  putCampaignsId: oc
    .route({
      method: 'PUT',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'handle updation of campaign',
      successDescription: 'updated campaign object',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        subject: v.optional(v.string()),
        lists: v.optional(v.array(v.number())),
        from_email: v.optional(v.string()),
        content_type: v.optional(v.string()),
        messenger: v.optional(v.string()),
        type: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        send_later: v.optional(v.boolean()),
        send_at: v.optional(
          v.partial(v.object({ headers: v.array(v.object({})), template_id: v.number() })),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CampaignUpdateSchema }))),
  deleteCampaignsId: oc
    .route({
      method: 'DELETE',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'deletes specified campaign',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  getCampaignsRunningStats: oc
    .route({
      method: 'GET',
      path: '/campaigns/running/stats',
      tags: ['Campaigns'],
      description: 'returns stats of a given set of campaign IDs.',
      successDescription: 'list of stats for given set of campaign ids',
    })
    .input(
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CampaignStatsSchema) }))),
  getCampaignsAnalyticsType: oc
    .route({
      method: 'GET',
      path: '/campaigns/analytics/{type}',
      tags: ['Campaigns'],
      description: 'retrieves view counts for a campaign.',
      successDescription: 'list of stats for given set of campaign ids',
    })
    .input(
      v.object({
        type: v.picklist(['links', 'views', 'clicks', 'bounces']),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.string(),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CampaignAnalyticsCountSchema) }))),
  getCampaignsIdPreview: oc
    .route({
      method: 'GET',
      path: '/campaigns/{id}/preview',
      tags: ['Campaigns'],
      description: 'renders the HTML preview of a campaign body',
      successDescription: 'HTML Preview of requested campaign',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postCampaignsIdPreview: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/preview',
      tags: ['Campaigns'],
      description: 'renders the HTML preview of a campaign body',
      successDescription: 'HTML Preview of requested campaign',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postCampaignsIdText: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/text',
      tags: ['Campaigns'],
      description: 'renders the HTML preview of a campaign body',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  putCampaignsIdStatus: oc
    .route({
      method: 'PUT',
      path: '/campaigns/{id}/status',
      tags: ['Campaigns'],
      description: 'handles campaign status modification',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(v.picklist(['scheduled', 'running', 'paused', 'cancelled'])),
      }),
    )
    .output(v.partial(v.object({ data: CampaignSchema }))),
  putCampaignsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/campaigns/{id}/archive',
      tags: ['Campaigns'],
      description: 'handles campaign status modification',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        archive: v.optional(v.boolean()),
        archive_template_id: v.optional(v.pipe(v.number(), v.integer())),
        archive_meta: v.optional(v.object({})),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  postCampaignsIdContent: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/content',
      tags: ['Campaigns'],
      description: 'handles campaign content (body) format conversions.',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        created_at: v.optional(v.string()),
        updated_at: v.optional(v.string()),
        CampaignID: v.optional(v.pipe(v.number(), v.integer())),
        views: v.optional(v.pipe(v.number(), v.integer())),
        clicks: v.optional(v.pipe(v.number(), v.integer())),
        lists: v.optional(
          v.array(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }))),
        ),
        started_at: v.optional(v.string()),
        to_send: v.optional(v.pipe(v.number(), v.integer())),
        sent: v.optional(v.pipe(v.number(), v.integer())),
        uuid: v.optional(v.string()),
        type: v.optional(v.picklist(['regular', 'optin'])),
        name: v.optional(v.string()),
        subject: v.optional(v.string()),
        from_email: v.optional(v.string()),
        body: v.optional(v.string()),
        send_at: v.optional(v.string()),
        status: v.optional(v.string()),
        content_type: v.optional(v.picklist(['richtext', 'html', 'markdown', 'plain'])),
        tags: v.optional(v.array(v.string())),
        template_id: v.optional(v.pipe(v.number(), v.integer())),
        messenger: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.string() }))),
  postCampaignsIdTest: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/test',
      tags: ['Campaigns'],
      description: 'handles sending of campaign message to arbitrary subscribers for testing',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        subject: v.optional(v.string()),
        lists: v.optional(v.array(v.number())),
        from_email: v.optional(v.string()),
        content_type: v.optional(v.string()),
        messenger: v.optional(v.string()),
        type: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        send_later: v.optional(v.boolean()),
        send_at: v.optional(
          v.partial(v.object({ headers: v.array(v.object({})), template_id: v.number() })),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  getMedia: oc
    .route({
      method: 'GET',
      path: '/media',
      tags: ['Media'],
      description: 'handles retrieval of uploaded media.',
      successDescription: 'response',
    })
    .output(v.partial(v.object({ data: v.array(MediaFileObjectSchema) }))),
  postMedia: oc
    .route({
      method: 'POST',
      path: '/media',
      tags: ['Media'],
      description: 'handles media file uploads.',
      successDescription: 'response',
    })
    .output(v.partial(v.object({ data: MediaFileObjectSchema }))),
  getMediaId: oc
    .route({
      method: 'GET',
      path: '/media/{id}',
      tags: ['Media'],
      description: 'handles retrieval of uploaded media.',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MediaFileObjectSchema }))),
  deleteMediaId: oc
    .route({
      method: 'DELETE',
      path: '/media/{id}',
      tags: ['Media'],
      description: 'handles deletion of uploaded media.',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      description: 'handles retrieval of templates',
      successDescription: 'response',
    })
    .input(
      v.object({
        no_body: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TemplateSchema) }))),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Templates'],
      description: 'handles template creation',
      successDescription: 'response',
    })
    .input(NewTemplateSchema)
    .output(v.partial(v.object({ data: TemplateSchema }))),
  getTemplatesId: oc
    .route({
      method: 'GET',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles retrieval of templates',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        no_body: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema }))),
  putTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles template modification',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the template'))),
        type: v.optional(
          v.pipe(
            v.picklist(['campaign', 'campaign_visual', 'tx']),
            v.description('Type of the template'),
          ),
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
        body: v.optional(v.pipe(v.string(), v.description('HTML body of the template'))),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema }))),
  deleteTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles deletion of templates',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() }))),
  postTemplatesPreview: oc.route({
    method: 'POST',
    path: '/templates/preview',
    tags: ['Templates'],
    description: 'get the HTML preview of a template.',
    successDescription: 'response',
  }),
  getTemplatesIdPreview: oc
    .route({
      method: 'GET',
      path: '/templates/{id}/preview',
      tags: ['Templates'],
      description: 'renders the HTML preview of a template.',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  putTemplatesIdDefault: oc
    .route({
      method: 'PUT',
      path: '/templates/{id}/default',
      tags: ['Templates'],
      description: 'handles template modification.',
      successDescription: 'response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TemplateSchema),
  postTx: oc
    .route({
      method: 'POST',
      path: '/tx',
      tags: ['Transactional'],
      description: 'send message to a subscriber',
    })
    .input(TransactionalMessageSchema)
    .output(v.partial(v.object({ data: v.boolean() }))),
  deleteMaintenanceSubscribersType: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/subscribers/{type}',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      successDescription: 'response',
    })
    .input(v.object({ type: v.string() }))
    .output(
      v.partial(
        v.object({ data: v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })) }),
      ),
    ),
  deleteMaintenanceAnalyticsType: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/analytics/{type}',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) campaign analytics.',
      successDescription: 'response',
    })
    .input(v.object({ type: v.string() }))
    .output(v.partial(v.object({ data: v.boolean() }))),
  deleteMaintenanceSubscriptionsUnconfirmed: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/subscriptions/unconfirmed',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      successDescription: 'response',
    })
    .output(
      v.partial(
        v.object({ data: v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })) }),
      ),
    ),
  getPublicLists: oc
    .route({
      method: 'GET',
      path: '/public/lists',
      tags: ['Public'],
      description: 'returns the list of public lists with minimal fields',
      successDescription: 'response',
    })
    .output(v.array(v.partial(v.object({ uuid: v.string(), name: v.string() })))),
  postPublicSubscription: oc
    .route({
      method: 'POST',
      path: '/public/subscription',
      tags: ['Public'],
      description:
        'Requires app.enable_public_subscription_api (disabled by default). Independent of the public subscription page and does not enforce CAPTCHA. Configure rate limits or access restrictions at your reverse proxy as needed.',
      successDescription: 'response',
    })
    .input(
      v.partial(v.object({ name: v.string(), email: v.string(), list_uuids: v.array(v.string()) })),
    )
    .output(v.partial(v.object({ has_optin: v.boolean() }))),
}
