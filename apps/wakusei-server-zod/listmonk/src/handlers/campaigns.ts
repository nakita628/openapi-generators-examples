import { os } from '@orpc/server'
import * as z from 'zod'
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(z.object({ data: CampaignUpdateSchema.exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      no_body: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({ data: CampaignSchema.exactOptional() }))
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
  .output(z.object({ data: CampaignUpdateSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCampaignsId = os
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
  .output(z.object({ data: z.boolean().exactOptional() }))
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
  .output(z.object({ data: z.array(CampaignStatsSchema).exactOptional() }))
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
    z.object({
      type: z.enum(['links', 'views', 'clicks', 'bounces']),
      from: z.iso.date(),
      to: z.string(),
      id: z.string(),
    }),
  )
  .output(z.object({ data: z.array(CampaignAnalyticsCountSchema).exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z.enum(['scheduled', 'running', 'paused', 'cancelled']).exactOptional(),
    }),
  )
  .output(z.object({ data: CampaignSchema.exactOptional() }))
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
  .output(z.object({ data: z.boolean().exactOptional() }))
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
  .output(z.object({ data: z.string().exactOptional() }))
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
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
