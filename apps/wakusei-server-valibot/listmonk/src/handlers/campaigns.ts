import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CampaignAnalyticsCountSchema,
  CampaignRequestSchema,
  CampaignSchema,
  CampaignStatsSchema,
  CampaignUpdateSchema,
} from '../components'

export const getCampaigns = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaigns = os
  .route({
    method: 'POST',
    path: '/campaigns',
    tags: ['Campaigns'],
    description: 'handles campaign creation',
    successDescription: 'new campaign object',
  })
  .input(CampaignRequestSchema)
  .output(v.partial(v.object({ data: CampaignUpdateSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCampaignsId = os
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
  .output(v.partial(v.object({ data: CampaignSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCampaignsId = os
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
  .output(v.partial(v.object({ data: CampaignUpdateSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCampaignsId = os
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
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCampaignsRunningStats = os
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
  .output(v.partial(v.object({ data: v.array(CampaignStatsSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCampaignsAnalyticsType = os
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
  .output(v.partial(v.object({ data: v.array(CampaignAnalyticsCountSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCampaignsIdPreview = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsIdPreview = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsIdText = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCampaignsIdStatus = os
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
  .output(v.partial(v.object({ data: CampaignSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCampaignsIdArchive = os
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
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsIdContent = os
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
  .output(v.partial(v.object({ data: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsIdTest = os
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
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
