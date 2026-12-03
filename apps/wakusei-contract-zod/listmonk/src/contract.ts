import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.object({ data: z.boolean().exactOptional() })),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Miscellaneous'],
      description: 'returns general server config.',
      successDescription: 'A server config object',
    })
    .output(z.object({ data: ServerConfigSchema.exactOptional() })),
  getLangLang: oc
    .route({
      method: 'GET',
      path: '/lang/{lang}',
      tags: ['Miscellaneous'],
      description: 'returns the JSON language pack given the language code',
      successDescription: 'requested language pack',
    })
    .input(z.object({ lang: z.string() }))
    .output(z.object({ data: LanguagePackSchema.exactOptional() })),
  getDashboardCharts: oc
    .route({
      method: 'GET',
      path: '/dashboard/charts',
      tags: ['Miscellaneous'],
      description: 'returns chart data points to render on the dashboard.',
      successDescription: 'chart data points',
    })
    .output(z.object({ data: DashboardChartSchema.exactOptional() })),
  getDashboardCounts: oc
    .route({
      method: 'GET',
      path: '/dashboard/counts',
      tags: ['Miscellaneous'],
      description: 'returns stats counts to show on the dashboard',
      successDescription: 'stat counts',
    })
    .output(z.object({ data: DashboardCountSchema.exactOptional() })),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      tags: ['Settings'],
      description: 'returns settings from DB',
      successDescription: 'settings object',
    })
    .output(z.object({ data: SettingsSchema.exactOptional() })),
  putSettings: oc
    .route({
      method: 'PUT',
      path: '/settings',
      tags: ['Settings'],
      description: 'returns updated settings from the DB.',
      successDescription: 'updated settings object',
    })
    .input(SettingsSchema)
    .output(z.object({ data: z.boolean().exactOptional() })),
  postSettingsSmtpTest: oc
    .route({
      method: 'POST',
      path: '/settings/smtp/test',
      tags: ['Settings'],
      description: 'test smtp settings',
      successDescription: 'updated SMTP test settings',
    })
    .input(SMTPTestSchema)
    .output(z.object({ data: z.boolean().exactOptional() })),
  postAdminReload: oc
    .route({
      method: 'POST',
      path: '/admin/reload',
      tags: ['Admin'],
      description: 'restarts the app',
    })
    .output(z.object({ data: z.boolean().exactOptional() })),
  getLogs: oc
    .route({
      method: 'GET',
      path: '/logs',
      tags: ['Logs'],
      description: 'returns the log entries stored in the log buffer',
      successDescription: 'stored log entries',
    })
    .output(z.object({ data: z.array(z.string()).exactOptional() })),
  getSubscribers: oc
    .route({
      method: 'GET',
      path: '/subscribers',
      tags: ['Subscribers'],
      description: 'returns all subscribers.',
      successDescription: 'subscribers list',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        subscription_status: z.string().exactOptional(),
        list_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            results: z.array(SubscriberSchema).exactOptional(),
            query: z.string().exactOptional(),
            total: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            page: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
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
    .output(z.object({ data: SubscriberSchema.exactOptional() })),
  deleteSubscribers: oc
    .route({
      method: 'DELETE',
      path: '/subscribers',
      tags: ['Subscribers'],
      description: 'handles subscribers deletion',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: z.boolean().exactOptional() })),
  getSubscribersId: oc
    .route({
      method: 'GET',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'handles the retrieval of a single subscriber by ID.',
      successDescription: 'gets a single subscriber.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: SubscriberSchema.exactOptional() })),
  putSubscribersId: oc
    .route({
      method: 'PUT',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'modify subscriber data',
      successDescription: 'returns updated subscriber.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        lists: z.array(z.int()).exactOptional(),
        list_uuids: z.array(z.string()).exactOptional(),
        preconfirm_subscriptions: z.boolean().exactOptional(),
        attribs: z.any().exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriberSchema.exactOptional() })),
  deleteSubscribersId: oc
    .route({
      method: 'DELETE',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'handles subscriber deletion based on id',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  putSubscribersLists: oc
    .route({
      method: 'PUT',
      path: '/subscribers/lists',
      tags: ['Subscribers'],
      description: 'handles bulk addition or removal of subscribers',
    })
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() })),
  putSubscribersListsId: oc
    .route({
      method: 'PUT',
      path: '/subscribers/lists/{id}',
      tags: ['Subscribers'],
      description: 'handles bulk addition or removal of subscribers for a specified list id',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        query: z.string().exactOptional(),
        ids: z
          .array(z.int())
          .meta({ description: 'The ids of the subscribers to be modified.' })
          .exactOptional(),
        action: z
          .enum(['add', 'remove', 'unsubscribe'])
          .meta({ description: 'Whether to add, remove, or unsubscribe the users.' })
          .exactOptional(),
        target_list_ids: z
          .int()
          .meta({ description: 'The ids of the lists to be modified.' })
          .exactOptional(),
        status: z
          .enum(['confirmed', 'unconfirmed', 'unsubscribed'])
          .meta({ description: 'confirmed, unconfirmed, or unsubscribed status.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  putSubscribersBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/blocklist',
      tags: ['Subscribers'],
      description: 'handles blocklisting of subscriber list',
    })
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() })),
  putSubscribersIdBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/{id}/blocklist',
      tags: ['Subscribers'],
      description: 'handles the blocklisting of one or more subscribers.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        query: z.string().exactOptional(),
        ids: z
          .array(z.int())
          .meta({ description: 'The ids of the subscribers to be modified.' })
          .exactOptional(),
        action: z
          .enum(['add', 'remove', 'unsubscribe'])
          .meta({ description: 'Whether to add, remove, or unsubscribe the users.' })
          .exactOptional(),
        target_list_ids: z
          .int()
          .meta({ description: 'The ids of the lists to be modified.' })
          .exactOptional(),
        status: z
          .enum(['confirmed', 'unconfirmed', 'unsubscribed'])
          .meta({ description: 'confirmed, unconfirmed, or unsubscribed status.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  getSubscribersIdExport: oc
    .route({
      method: 'GET',
      path: '/subscribers/{id}/export',
      tags: ['Subscribers'],
      description: "retrieves a subscriber's profile",
      successDescription: 'subscriber data object',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.array(BounceSchema).exactOptional() })),
  deleteSubscribersIdBounces: oc
    .route({
      method: 'DELETE',
      path: '/subscribers/{id}/bounces',
      tags: ['Subscribers'],
      description: "deletes a subscriber's bounce records",
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  postSubscribersIdOptin: oc
    .route({
      method: 'POST',
      path: '/subscribers/{id}/optin',
      tags: ['Subscribers'],
      description: 'sends an optin confirmation e-mail to a subscriber.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  postSubscribersQueryDelete: oc
    .route({
      method: 'POST',
      path: '/subscribers/query/delete',
      tags: ['Subscribers'],
      description: 'bulk deletes based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() })),
  putSubscribersQueryBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/query/blocklist',
      tags: ['Subscribers'],
      description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() })),
  putSubscribersQueryLists: oc
    .route({
      method: 'PUT',
      path: '/subscribers/query/lists',
      tags: ['Subscribers'],
      description:
        'bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() })),
  getBounces: oc
    .route({
      method: 'GET',
      path: '/bounces',
      tags: ['Bounces'],
      description: 'handles retrieval of bounce records.',
      successDescription: 'list of bounce records',
    })
    .input(
      z.object({
        campaign_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        source: z.string().exactOptional(),
        order_by: z.enum(['email', 'campaign_name', 'source', 'created_at']).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            results: z.array(BounceSchema).exactOptional(),
            query: z.string().exactOptional(),
            total: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            page: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  deleteBounces: oc
    .route({
      method: 'DELETE',
      path: '/bounces',
      tags: ['Bounces'],
      description: 'handles deletion of bounce records.',
    })
    .input(z.object({ all: z.stringbool().exactOptional(), id: z.string().exactOptional() }))
    .output(z.object({ data: z.boolean().exactOptional() })),
  getBouncesId: oc
    .route({
      method: 'GET',
      path: '/bounces/{id}',
      tags: ['Bounces'],
      description: 'handles retrieval of bounce record by id',
      successDescription: 'bounce object',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: BounceSchema.exactOptional() })),
  deleteBouncesId: oc
    .route({
      method: 'DELETE',
      path: '/bounces/{id}',
      tags: ['Bounces'],
      description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        minimal: z.stringbool().exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            results: z.array(ListSchema).exactOptional(),
            total: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            page: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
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
    .output(z.object({ data: ListSchema.exactOptional() })),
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
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: ListSchema.exactOptional() })),
  putListsListId: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}',
      tags: ['Lists'],
      description: 'handles list modification',
      successDescription: 'updated list object',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.int().exactOptional(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        optin: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        subscriber_count: z.int().exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: ListSchema.exactOptional() })),
  deleteListsListId: oc
    .route({
      method: 'DELETE',
      path: '/lists/{list_id}',
      tags: ['Lists'],
      description: 'handles list deletion, either a single one (ID in the URI), or a list.',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  getImportSubscribers: oc
    .route({
      method: 'GET',
      path: '/import/subscribers',
      tags: ['Import'],
      description: 'returns import status.',
      successDescription: 'import status',
    })
    .output(z.object({ data: ImportStatusSchema.exactOptional() })),
  postImportSubscribers: oc
    .route({
      method: 'POST',
      path: '/import/subscribers',
      tags: ['Import'],
      description:
        'handles the uploading and bulk importing of a ZIP file of one or more CSV files.',
      successDescription: 'updated import status',
    })
    .output(z.object({ data: ImportStatusSchema.exactOptional() })),
  deleteImportSubscribers: oc
    .route({
      method: 'DELETE',
      path: '/import/subscribers',
      tags: ['Import'],
      description: 'sends a stop signal to the importer.',
      successDescription: 'response',
    })
    .output(z.object({ data: ImportStatusSchema.exactOptional() })),
  getImportSubscribersLogs: oc
    .route({
      method: 'GET',
      path: '/import/subscribers/logs',
      tags: ['Import'],
      description: 'returns import logs from an ongoing import',
      successDescription: 'import statistics',
    })
    .output(z.object({ data: z.string().exactOptional() })),
  getCampaigns: oc
    .route({
      method: 'GET',
      path: '/campaigns',
      tags: ['Campaigns'],
      description: 'handles retrieval of campaigns',
      successDescription: 'list of campaigns',
    })
    .input(
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['scheduled', 'running', 'paused', 'cancelled'])),
          )
          .exactOptional(),
        no_body: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            results: z.array(CampaignSchema).exactOptional(),
            query: z.string().exactOptional(),
            total: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            page: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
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
    .output(z.object({ data: CampaignUpdateSchema.exactOptional() })),
  getCampaignsId: oc
    .route({
      method: 'GET',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'handles retrieval of campaigns.',
      successDescription: 'campaign object',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        no_body: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({ data: CampaignSchema.exactOptional() })),
  putCampaignsId: oc
    .route({
      method: 'PUT',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'handle updation of campaign',
      successDescription: 'updated campaign object',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        lists: z.array(z.number()).exactOptional(),
        from_email: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        messenger: z.string().exactOptional(),
        type: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        send_later: z.boolean().exactOptional(),
        send_at: z
          .object({
            headers: z.array(z.object({})).exactOptional(),
            template_id: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CampaignUpdateSchema.exactOptional() })),
  deleteCampaignsId: oc
    .route({
      method: 'DELETE',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'deletes specified campaign',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  getCampaignsRunningStats: oc
    .route({
      method: 'GET',
      path: '/campaigns/running/stats',
      tags: ['Campaigns'],
      description: 'returns stats of a given set of campaign IDs.',
      successDescription: 'list of stats for given set of campaign ids',
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(z.object({ data: z.array(CampaignStatsSchema).exactOptional() })),
  getCampaignsAnalyticsType: oc
    .route({
      method: 'GET',
      path: '/campaigns/analytics/{type}',
      tags: ['Campaigns'],
      description: 'retrieves view counts for a campaign.',
      successDescription: 'list of stats for given set of campaign ids',
    })
    .input(
      z.object({
        type: z.enum(['links', 'views', 'clicks', 'bounces']),
        from: z.iso.date(),
        to: z.string(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: z.array(CampaignAnalyticsCountSchema).exactOptional() })),
  getCampaignsIdPreview: oc
    .route({
      method: 'GET',
      path: '/campaigns/{id}/preview',
      tags: ['Campaigns'],
      description: 'renders the HTML preview of a campaign body',
      successDescription: 'HTML Preview of requested campaign',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z.enum(['scheduled', 'running', 'paused', 'cancelled']).exactOptional(),
      }),
    )
    .output(z.object({ data: CampaignSchema.exactOptional() })),
  putCampaignsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/campaigns/{id}/archive',
      tags: ['Campaigns'],
      description: 'handles campaign status modification',
      successDescription: 'response',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        archive: z.boolean().exactOptional(),
        archive_template_id: z.int().exactOptional(),
        archive_meta: z.object({}).exactOptional(),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  postCampaignsIdContent: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/content',
      tags: ['Campaigns'],
      description: 'handles campaign content (body) format conversions.',
      successDescription: 'response',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        CampaignID: z.int().exactOptional(),
        views: z.int().exactOptional(),
        clicks: z.int().exactOptional(),
        lists: z
          .array(z.object({ id: z.int().exactOptional(), name: z.string().exactOptional() }))
          .exactOptional(),
        started_at: z.string().exactOptional(),
        to_send: z.int().exactOptional(),
        sent: z.int().exactOptional(),
        uuid: z.string().exactOptional(),
        type: z.enum(['regular', 'optin']).exactOptional(),
        name: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        from_email: z.string().exactOptional(),
        body: z.string().exactOptional(),
        send_at: z.string().exactOptional(),
        status: z.string().exactOptional(),
        content_type: z.enum(['richtext', 'html', 'markdown', 'plain']).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        template_id: z.int().exactOptional(),
        messenger: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.string().exactOptional() })),
  postCampaignsIdTest: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/test',
      tags: ['Campaigns'],
      description: 'handles sending of campaign message to arbitrary subscribers for testing',
      successDescription: 'response',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        lists: z.array(z.number()).exactOptional(),
        from_email: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        messenger: z.string().exactOptional(),
        type: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        send_later: z.boolean().exactOptional(),
        send_at: z
          .object({
            headers: z.array(z.object({})).exactOptional(),
            template_id: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  getMedia: oc
    .route({
      method: 'GET',
      path: '/media',
      tags: ['Media'],
      description: 'handles retrieval of uploaded media.',
      successDescription: 'response',
    })
    .output(z.object({ data: z.array(MediaFileObjectSchema).exactOptional() })),
  postMedia: oc
    .route({
      method: 'POST',
      path: '/media',
      tags: ['Media'],
      description: 'handles media file uploads.',
      successDescription: 'response',
    })
    .output(z.object({ data: MediaFileObjectSchema.exactOptional() })),
  getMediaId: oc
    .route({
      method: 'GET',
      path: '/media/{id}',
      tags: ['Media'],
      description: 'handles retrieval of uploaded media.',
      successDescription: 'response',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: MediaFileObjectSchema.exactOptional() })),
  deleteMediaId: oc
    .route({
      method: 'DELETE',
      path: '/media/{id}',
      tags: ['Media'],
      description: 'handles deletion of uploaded media.',
      successDescription: 'response',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      description: 'handles retrieval of templates',
      successDescription: 'response',
    })
    .input(z.object({ no_body: z.stringbool() }))
    .output(z.object({ data: z.array(TemplateSchema).exactOptional() })),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Templates'],
      description: 'handles template creation',
      successDescription: 'response',
    })
    .input(NewTemplateSchema)
    .output(z.object({ data: TemplateSchema.exactOptional() })),
  getTemplatesId: oc
    .route({
      method: 'GET',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles retrieval of templates',
      successDescription: 'response',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        no_body: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({ data: TemplateSchema.exactOptional() })),
  putTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles template modification',
      successDescription: 'response',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().meta({ description: 'Name of the template' }).exactOptional(),
        type: z
          .enum(['campaign', 'campaign_visual', 'tx'])
          .meta({ description: 'Type of the template' })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'Subject line for the template (only for tx)' })
          .exactOptional(),
        body_source: z
          .string()
          .meta({
            description: 'JSON source for the email-builder template (only for campaign_visual)',
          })
          .exactOptional(),
        body: z.string().meta({ description: 'HTML body of the template' }).exactOptional(),
      }),
    )
    .output(z.object({ data: TemplateSchema.exactOptional() })),
  deleteTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles deletion of templates',
      successDescription: 'response',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .output(z.object({ data: z.boolean().exactOptional() })),
  deleteMaintenanceSubscribersType: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/subscribers/{type}',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      successDescription: 'response',
    })
    .input(z.object({ type: z.string() }))
    .output(z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() })),
  deleteMaintenanceAnalyticsType: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/analytics/{type}',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) campaign analytics.',
      successDescription: 'response',
    })
    .input(z.object({ type: z.string() }))
    .output(z.object({ data: z.boolean().exactOptional() })),
  deleteMaintenanceSubscriptionsUnconfirmed: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/subscriptions/unconfirmed',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      successDescription: 'response',
    })
    .output(z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() })),
  getPublicLists: oc
    .route({
      method: 'GET',
      path: '/public/lists',
      tags: ['Public'],
      description: 'returns the list of public lists with minimal fields',
      successDescription: 'response',
    })
    .output(
      z.array(z.object({ uuid: z.string().exactOptional(), name: z.string().exactOptional() })),
    ),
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
      z.object({
        name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        list_uuids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ has_optin: z.boolean().exactOptional() })),
}
