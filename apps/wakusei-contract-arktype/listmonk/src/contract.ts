import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .output(type({ 'data?': 'boolean' })),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Miscellaneous'],
      description: 'returns general server config.',
      successDescription: 'A server config object',
    })
    .output(type({ 'data?': ServerConfigSchema })),
  getLangLang: oc
    .route({
      method: 'GET',
      path: '/lang/{lang}',
      tags: ['Miscellaneous'],
      description: 'returns the JSON language pack given the language code',
      successDescription: 'requested language pack',
    })
    .input(type({ lang: type('string') }))
    .output(type({ 'data?': LanguagePackSchema })),
  getDashboardCharts: oc
    .route({
      method: 'GET',
      path: '/dashboard/charts',
      tags: ['Miscellaneous'],
      description: 'returns chart data points to render on the dashboard.',
      successDescription: 'chart data points',
    })
    .output(type({ 'data?': DashboardChartSchema })),
  getDashboardCounts: oc
    .route({
      method: 'GET',
      path: '/dashboard/counts',
      tags: ['Miscellaneous'],
      description: 'returns stats counts to show on the dashboard',
      successDescription: 'stat counts',
    })
    .output(type({ 'data?': DashboardCountSchema })),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      tags: ['Settings'],
      description: 'returns settings from DB',
      successDescription: 'settings object',
    })
    .output(type({ 'data?': SettingsSchema })),
  putSettings: oc
    .route({
      method: 'PUT',
      path: '/settings',
      tags: ['Settings'],
      description: 'returns updated settings from the DB.',
      successDescription: 'updated settings object',
    })
    .input(SettingsSchema)
    .output(type({ 'data?': 'boolean' })),
  postSettingsSmtpTest: oc
    .route({
      method: 'POST',
      path: '/settings/smtp/test',
      tags: ['Settings'],
      description: 'test smtp settings',
      successDescription: 'updated SMTP test settings',
    })
    .input(SMTPTestSchema)
    .output(type({ 'data?': 'boolean' })),
  postAdminReload: oc
    .route({
      method: 'POST',
      path: '/admin/reload',
      tags: ['Admin'],
      description: 'restarts the app',
    })
    .output(type({ 'data?': 'boolean' })),
  getLogs: oc
    .route({
      method: 'GET',
      path: '/logs',
      tags: ['Logs'],
      description: 'returns the log entries stored in the log buffer',
      successDescription: 'stored log entries',
    })
    .output(type({ 'data?': 'string[]' })),
  getSubscribers: oc
    .route({
      method: 'GET',
      path: '/subscribers',
      tags: ['Subscribers'],
      description: 'returns all subscribers.',
      successDescription: 'subscribers list',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of items to return per page'),
            type("'all'").describe('Return all results without pagination'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'query?': type('string'),
        'order_by?': type("'name' | 'status' | 'created_at' | 'updated_at'"),
        'order?': type("'ASC' | 'DESC'"),
        'subscription_status?': type('string'),
        'list_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'results?': type(SubscriberSchema).array(),
          'query?': 'string',
          'total?': 'number.integer',
          'per_page?': 'number.integer',
          'page?': 'number.integer',
        }),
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
    .output(type({ 'data?': SubscriberSchema })),
  deleteSubscribers: oc
    .route({
      method: 'DELETE',
      path: '/subscribers',
      tags: ['Subscribers'],
      description: 'handles subscribers deletion',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': 'boolean' })),
  getSubscribersId: oc
    .route({
      method: 'GET',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'handles the retrieval of a single subscriber by ID.',
      successDescription: 'gets a single subscriber.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': SubscriberSchema })),
  putSubscribersId: oc
    .route({
      method: 'PUT',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'modify subscriber data',
      successDescription: 'returns updated subscriber.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'email?': type('string'),
        'name?': type('string'),
        'status?': type('string'),
        'lists?': type('number.integer[]'),
        'list_uuids?': type('string[]'),
        'preconfirm_subscriptions?': type('boolean'),
        'attribs?': type('unknown'),
      }),
    )
    .output(type({ 'data?': SubscriberSchema })),
  deleteSubscribersId: oc
    .route({
      method: 'DELETE',
      path: '/subscribers/{id}',
      tags: ['Subscribers'],
      description: 'handles subscriber deletion based on id',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  putSubscribersLists: oc
    .route({
      method: 'PUT',
      path: '/subscribers/lists',
      tags: ['Subscribers'],
      description: 'handles bulk addition or removal of subscribers',
    })
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' })),
  putSubscribersListsId: oc
    .route({
      method: 'PUT',
      path: '/subscribers/lists/{id}',
      tags: ['Subscribers'],
      description: 'handles bulk addition or removal of subscribers for a specified list id',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'query?': type('string'),
        'ids?': type('number.integer[]').describe('The ids of the subscribers to be modified.'),
        'action?': type("'add' | 'remove' | 'unsubscribe'").describe(
          'Whether to add, remove, or unsubscribe the users.',
        ),
        'target_list_ids?': type('number.integer').describe('The ids of the lists to be modified.'),
        'status?': type("'confirmed' | 'unconfirmed' | 'unsubscribed'").describe(
          'confirmed, unconfirmed, or unsubscribed status.',
        ),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  putSubscribersBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/blocklist',
      tags: ['Subscribers'],
      description: 'handles blocklisting of subscriber list',
    })
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' })),
  putSubscribersIdBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/{id}/blocklist',
      tags: ['Subscribers'],
      description: 'handles the blocklisting of one or more subscribers.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'query?': type('string'),
        'ids?': type('number.integer[]').describe('The ids of the subscribers to be modified.'),
        'action?': type("'add' | 'remove' | 'unsubscribe'").describe(
          'Whether to add, remove, or unsubscribe the users.',
        ),
        'target_list_ids?': type('number.integer').describe('The ids of the lists to be modified.'),
        'status?': type("'confirmed' | 'unconfirmed' | 'unsubscribed'").describe(
          'confirmed, unconfirmed, or unsubscribed status.',
        ),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  getSubscribersIdExport: oc
    .route({
      method: 'GET',
      path: '/subscribers/{id}/export',
      tags: ['Subscribers'],
      description: "retrieves a subscriber's profile",
      successDescription: 'subscriber data object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': type(BounceSchema).array() })),
  deleteSubscribersIdBounces: oc
    .route({
      method: 'DELETE',
      path: '/subscribers/{id}/bounces',
      tags: ['Subscribers'],
      description: "deletes a subscriber's bounce records",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  postSubscribersIdOptin: oc
    .route({
      method: 'POST',
      path: '/subscribers/{id}/optin',
      tags: ['Subscribers'],
      description: 'sends an optin confirmation e-mail to a subscriber.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  postSubscribersQueryDelete: oc
    .route({
      method: 'POST',
      path: '/subscribers/query/delete',
      tags: ['Subscribers'],
      description: 'bulk deletes based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' })),
  putSubscribersQueryBlocklist: oc
    .route({
      method: 'PUT',
      path: '/subscribers/query/blocklist',
      tags: ['Subscribers'],
      description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' })),
  putSubscribersQueryLists: oc
    .route({
      method: 'PUT',
      path: '/subscribers/query/lists',
      tags: ['Subscribers'],
      description:
        'bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression.',
    })
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' })),
  getBounces: oc
    .route({
      method: 'GET',
      path: '/bounces',
      tags: ['Bounces'],
      description: 'handles retrieval of bounce records.',
      successDescription: 'list of bounce records',
    })
    .input(
      type({
        'campaign_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of items to return per page'),
            type("'all'").describe('Return all results without pagination'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'source?': type('string'),
        'order_by?': type("'email' | 'campaign_name' | 'source' | 'created_at'"),
        'order?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'data?': type({
          'results?': type(BounceSchema).array(),
          'query?': 'string',
          'total?': 'number.integer',
          'per_page?': 'number.integer',
          'page?': 'number.integer',
        }),
      }),
    ),
  deleteBounces: oc
    .route({
      method: 'DELETE',
      path: '/bounces',
      tags: ['Bounces'],
      description: 'handles deletion of bounce records.',
    })
    .input(
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('string'),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  getBouncesId: oc
    .route({
      method: 'GET',
      path: '/bounces/{id}',
      tags: ['Bounces'],
      description: 'handles retrieval of bounce record by id',
      successDescription: 'bounce object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': BounceSchema })),
  deleteBouncesId: oc
    .route({
      method: 'DELETE',
      path: '/bounces/{id}',
      tags: ['Bounces'],
      description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of items to return per page'),
            type("'all'").describe('Return all results without pagination'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'query?': type('string'),
        'order_by?': type("'name' | 'status' | 'created_at' | 'updated_at'"),
        'order?': type("'ASC' | 'DESC'"),
        'minimal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type({
        'data?': type({
          'results?': type(ListSchema).array(),
          'total?': 'number.integer',
          'per_page?': 'number.integer',
          'page?': 'number.integer',
        }),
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
    .output(type({ 'data?': ListSchema })),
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
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': ListSchema })),
  putListsListId: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}',
      tags: ['Lists'],
      description: 'handles list modification',
      successDescription: 'updated list object',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id?': type('number.integer'),
        'created_at?': type('string'),
        'updated_at?': type('string'),
        'uuid?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'optin?': type('string'),
        'tags?': type('string[]'),
        'subscriber_count?': type('number.integer'),
        'description?': type('string'),
      }),
    )
    .output(type({ 'data?': ListSchema })),
  deleteListsListId: oc
    .route({
      method: 'DELETE',
      path: '/lists/{list_id}',
      tags: ['Lists'],
      description: 'handles list deletion, either a single one (ID in the URI), or a list.',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  getImportSubscribers: oc
    .route({
      method: 'GET',
      path: '/import/subscribers',
      tags: ['Import'],
      description: 'returns import status.',
      successDescription: 'import status',
    })
    .output(type({ 'data?': ImportStatusSchema })),
  postImportSubscribers: oc
    .route({
      method: 'POST',
      path: '/import/subscribers',
      tags: ['Import'],
      description:
        'handles the uploading and bulk importing of a ZIP file of one or more CSV files.',
      successDescription: 'updated import status',
    })
    .output(type({ 'data?': ImportStatusSchema })),
  deleteImportSubscribers: oc
    .route({
      method: 'DELETE',
      path: '/import/subscribers',
      tags: ['Import'],
      description: 'sends a stop signal to the importer.',
      successDescription: 'response',
    })
    .output(type({ 'data?': ImportStatusSchema })),
  getImportSubscribersLogs: oc
    .route({
      method: 'GET',
      path: '/import/subscribers/logs',
      tags: ['Import'],
      description: 'returns import logs from an ongoing import',
      successDescription: 'import statistics',
    })
    .output(type({ 'data?': 'string' })),
  getCampaigns: oc
    .route({
      method: 'GET',
      path: '/campaigns',
      tags: ['Campaigns'],
      description: 'handles retrieval of campaigns',
      successDescription: 'list of campaigns',
    })
    .input(
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'scheduled' | 'running' | 'paused' | 'cancelled'").array(),
        ),
        'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of items to return per page'),
            type("'all'").describe('Return all results without pagination'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order?': type("'ASC' | 'DESC'"),
        'order_by?': type("'name' | 'status' | 'created_at' | 'updated_at'"),
        'query?': type('string'),
      }),
    )
    .output(
      type({
        'data?': type({
          'results?': type(CampaignSchema).array(),
          'query?': 'string',
          'total?': 'number.integer',
          'per_page?': 'number.integer',
          'page?': 'number.integer',
        }),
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
    .output(type({ 'data?': CampaignUpdateSchema })),
  getCampaignsId: oc
    .route({
      method: 'GET',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'handles retrieval of campaigns.',
      successDescription: 'campaign object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'data?': CampaignSchema })),
  putCampaignsId: oc
    .route({
      method: 'PUT',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'handle updation of campaign',
      successDescription: 'updated campaign object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'subject?': type('string'),
        'lists?': type('number[]'),
        'from_email?': type('string'),
        'content_type?': type('string'),
        'messenger?': type('string'),
        'type?': type('string'),
        'tags?': type('string[]'),
        'send_later?': type('boolean'),
        'send_at?': type({ 'headers?': type(type({})).array(), 'template_id?': 'number' }),
      }),
    )
    .output(type({ 'data?': CampaignUpdateSchema })),
  deleteCampaignsId: oc
    .route({
      method: 'DELETE',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      description: 'deletes specified campaign',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  getCampaignsRunningStats: oc
    .route({
      method: 'GET',
      path: '/campaigns/running/stats',
      tags: ['Campaigns'],
      description: 'returns stats of a given set of campaign IDs.',
      successDescription: 'list of stats for given set of campaign ids',
    })
    .input(
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'data?': type(CampaignStatsSchema).array() })),
  getCampaignsAnalyticsType: oc
    .route({
      method: 'GET',
      path: '/campaigns/analytics/{type}',
      tags: ['Campaigns'],
      description: 'retrieves view counts for a campaign.',
      successDescription: 'list of stats for given set of campaign ids',
    })
    .input(
      type({
        type: type("'links' | 'views' | 'clicks' | 'bounces'"),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type('string'),
        id: type('string'),
      }),
    )
    .output(type({ 'data?': type(CampaignAnalyticsCountSchema).array() })),
  getCampaignsIdPreview: oc
    .route({
      method: 'GET',
      path: '/campaigns/{id}/preview',
      tags: ['Campaigns'],
      description: 'renders the HTML preview of a campaign body',
      successDescription: 'HTML Preview of requested campaign',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type("'scheduled' | 'running' | 'paused' | 'cancelled'"),
      }),
    )
    .output(type({ 'data?': CampaignSchema })),
  putCampaignsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/campaigns/{id}/archive',
      tags: ['Campaigns'],
      description: 'handles campaign status modification',
      successDescription: 'response',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'archive?': type('boolean'),
        'archive_template_id?': type('number.integer'),
        'archive_meta?': type({}),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  postCampaignsIdContent: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/content',
      tags: ['Campaigns'],
      description: 'handles campaign content (body) format conversions.',
      successDescription: 'response',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_at?': type('string'),
        'updated_at?': type('string'),
        'CampaignID?': type('number.integer'),
        'views?': type('number.integer'),
        'clicks?': type('number.integer'),
        'lists?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
        'started_at?': type('string'),
        'to_send?': type('number.integer'),
        'sent?': type('number.integer'),
        'uuid?': type('string'),
        'type?': type("'regular' | 'optin'"),
        'name?': type('string'),
        'subject?': type('string'),
        'from_email?': type('string'),
        'body?': type('string'),
        'send_at?': type('string'),
        'status?': type('string'),
        'content_type?': type("'richtext' | 'html' | 'markdown' | 'plain'"),
        'tags?': type('string[]'),
        'template_id?': type('number.integer'),
        'messenger?': type('string'),
        'from?': type('string'),
        'to?': type('string'),
      }),
    )
    .output(type({ 'data?': 'string' })),
  postCampaignsIdTest: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/test',
      tags: ['Campaigns'],
      description: 'handles sending of campaign message to arbitrary subscribers for testing',
      successDescription: 'response',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'subject?': type('string'),
        'lists?': type('number[]'),
        'from_email?': type('string'),
        'content_type?': type('string'),
        'messenger?': type('string'),
        'type?': type('string'),
        'tags?': type('string[]'),
        'send_later?': type('boolean'),
        'send_at?': type({ 'headers?': type(type({})).array(), 'template_id?': 'number' }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  getMedia: oc
    .route({
      method: 'GET',
      path: '/media',
      tags: ['Media'],
      description: 'handles retrieval of uploaded media.',
      successDescription: 'response',
    })
    .output(type({ 'data?': type(MediaFileObjectSchema).array() })),
  postMedia: oc
    .route({
      method: 'POST',
      path: '/media',
      tags: ['Media'],
      description: 'handles media file uploads.',
      successDescription: 'response',
    })
    .output(type({ 'data?': MediaFileObjectSchema })),
  getMediaId: oc
    .route({
      method: 'GET',
      path: '/media/{id}',
      tags: ['Media'],
      description: 'handles retrieval of uploaded media.',
      successDescription: 'response',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': MediaFileObjectSchema })),
  deleteMediaId: oc
    .route({
      method: 'DELETE',
      path: '/media/{id}',
      tags: ['Media'],
      description: 'handles deletion of uploaded media.',
      successDescription: 'response',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      description: 'handles retrieval of templates',
      successDescription: 'response',
    })
    .input(
      type({
        no_body: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'data?': type(TemplateSchema).array() })),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Templates'],
      description: 'handles template creation',
      successDescription: 'response',
    })
    .input(NewTemplateSchema)
    .output(type({ 'data?': TemplateSchema })),
  getTemplatesId: oc
    .route({
      method: 'GET',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles retrieval of templates',
      successDescription: 'response',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'data?': TemplateSchema })),
  putTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles template modification',
      successDescription: 'response',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('Name of the template'),
        'type?': type("'campaign' | 'campaign_visual' | 'tx'").describe('Type of the template'),
        'subject?': type('string').describe('Subject line for the template (only for tx)'),
        'body_source?': type('string').describe(
          'JSON source for the email-builder template (only for campaign_visual)',
        ),
        'body?': type('string').describe('HTML body of the template'),
      }),
    )
    .output(type({ 'data?': TemplateSchema })),
  deleteTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{id}',
      tags: ['Templates'],
      description: 'handles deletion of templates',
      successDescription: 'response',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'boolean' })),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .output(type({ 'data?': 'boolean' })),
  deleteMaintenanceSubscribersType: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/subscribers/{type}',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      successDescription: 'response',
    })
    .input(type({ type: type('string') }))
    .output(type({ 'data?': type({ 'count?': 'number.integer' }) })),
  deleteMaintenanceAnalyticsType: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/analytics/{type}',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) campaign analytics.',
      successDescription: 'response',
    })
    .input(type({ type: type('string') }))
    .output(type({ 'data?': 'boolean' })),
  deleteMaintenanceSubscriptionsUnconfirmed: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/subscriptions/unconfirmed',
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      successDescription: 'response',
    })
    .output(type({ 'data?': type({ 'count?': 'number.integer' }) })),
  getPublicLists: oc
    .route({
      method: 'GET',
      path: '/public/lists',
      tags: ['Public'],
      description: 'returns the list of public lists with minimal fields',
      successDescription: 'response',
    })
    .output(type(type({ 'uuid?': 'string', 'name?': 'string' })).array()),
  postPublicSubscription: oc
    .route({
      method: 'POST',
      path: '/public/subscription',
      tags: ['Public'],
      description:
        'Requires app.enable_public_subscription_api (disabled by default). Independent of the public subscription page and does not enforce CAPTCHA. Configure rate limits or access restrictions at your reverse proxy as needed.',
      successDescription: 'response',
    })
    .input(type({ 'name?': 'string', 'email?': 'string', 'list_uuids?': 'string[]' }))
    .output(type({ 'has_optin?': 'boolean' })),
}
