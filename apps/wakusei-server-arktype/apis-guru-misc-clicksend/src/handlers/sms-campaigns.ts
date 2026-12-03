import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSmsCampaigns = os
  .route({
    method: 'GET',
    path: '/sms-campaigns',
    tags: ['SMS Campaigns'],
    summary: 'Get list of SMS Campaigns',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsCampaignsPrice = os
  .route({
    method: 'POST',
    path: '/sms-campaigns/price',
    tags: ['SMS Campaigns'],
    summary: 'Calculate Price for SMS Campaign',
  })
  .input(
    type({
      body: type('string').describe('Your campaign message.'),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      list_id: type('number').describe('Your list id.'),
      name: type('string').describe('Your campaign name.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsCampaignsSend = os
  .route({
    method: 'POST',
    path: '/sms-campaigns/send',
    tags: ['SMS Campaigns'],
    summary: 'Use Short URL',
    description:
      'This is functionally identical to the **POST /sms-campaigns/send** endpoint, other than adding the `smsg.us/xxxxx` string to the message body additional `url_to_shorten` parameter.',
  })
  .input(
    type({
      body: type('string').describe('Your campaign message.'),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      list_id: type('number').describe('Your list id.'),
      name: type('string').describe('Your campaign name.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      url_to_shorten: type('string').describe(
        'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsCampaignsCampaignIdLinkExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/sms-campaigns/{campaign_id}/link-export?filename={filename}',
    tags: ['SMS Campaigns'],
    summary: 'Link Tracking Export',
    description: 'Compile all link tracking for the specified campaign into a CSV for download.',
  })
  .input(
    type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      filename: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsCampaignsCampaignIdLinkStatistics = os
  .route({
    method: 'GET',
    path: '/sms-campaigns/{campaign_id}/link-statistics',
    tags: ['SMS Campaigns'],
    summary: 'Link Statistics',
    description:
      "Get the breakdown of statistics for your campaign. Note that the returned values vary depending on your specific customers' interaction, so it's not safe to assume a value will always be specified.",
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsCampaignsCampaignIdLinkTracking = os
  .route({
    method: 'GET',
    path: '/sms-campaigns/{campaign_id}/link-tracking',
    tags: ['SMS Campaigns'],
    summary: 'Link Tracking',
    description:
      "This endpoint gives you a paginated overview of all the links in a particular campaign, and who has and hasn't visited them.",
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsCampaignsSmsCampaignId = os
  .route({
    method: 'GET',
    path: '/sms-campaigns/{sms_campaign_id}',
    tags: ['SMS Campaigns'],
    summary: 'Get SMS Campaign',
  })
  .input(
    type({
      sms_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsCampaignsSmsCampaignId = os
  .route({
    method: 'PUT',
    path: '/sms-campaigns/{sms_campaign_id}',
    tags: ['SMS Campaigns'],
    summary: 'Update an SMS Campaign',
  })
  .input(
    type({
      sms_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      body: type('string').describe('Your campaign message.'),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      list_id: type('number').describe('Your list id.'),
      name: type('string').describe('Your campaign name.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsCampaignsSmsCampaignIdCancel = os
  .route({
    method: 'PUT',
    path: '/sms-campaigns/{sms_campaign_id}/cancel',
    tags: ['SMS Campaigns'],
    summary: 'Cancel an SMS Campaign',
  })
  .input(
    type({
      sms_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
