import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ 'data?': CampaignUpdateSchema }))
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
  .output(type({ 'data?': CampaignSchema }))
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
  .output(type({ 'data?': CampaignUpdateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCampaignsId = os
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
  .output(type({ 'data?': 'boolean' }))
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
    type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type({ 'data?': type(CampaignStatsSchema).array() }))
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
    type({
      type: type("'links' | 'views' | 'clicks' | 'bounces'"),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type('string'),
      id: type('string'),
    }),
  )
  .output(type({ 'data?': type(CampaignAnalyticsCountSchema).array() }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type("'scheduled' | 'running' | 'paused' | 'cancelled'"),
    }),
  )
  .output(type({ 'data?': CampaignSchema }))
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
  .output(type({ 'data?': 'boolean' }))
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
  .output(type({ 'data?': 'string' }))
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
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
