import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .object({
        body: z.string().meta({ description: 'Your campaign message.' }),
        from: z
          .string()
          .meta({
            description:
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          })
          .exactOptional(),
        list_id: z.number().meta({ description: 'Your list id.' }),
        name: z.string().meta({ description: 'Your campaign name.' }),
      })
      .meta({
        examples: [
          {
            body: '(First Name), this is your new campaign message.',
            from: '+61353787448',
            list_id: 428,
            name: 'My Campaign 1',
          },
        ],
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
    z
      .object({
        body: z.string().meta({ description: 'Your campaign message.' }),
        from: z
          .string()
          .meta({
            description:
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          })
          .exactOptional(),
        list_id: z.number().meta({ description: 'Your list id.' }),
        name: z.string().meta({ description: 'Your campaign name.' }),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        url_to_shorten: z
          .string()
          .meta({
            description:
              'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
          }),
      })
      .meta({
        examples: [
          {
            body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
            from: '+61353787448',
            list_id: 428,
            name: 'My Campaign 1',
            schedule: 1444821615,
            url_to_shorten: 'http://yourdomain.com/',
          },
        ],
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
    z.object({
      campaign_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      filename: z.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsCampaignsSmsCampaignId = os
  .route({
    method: 'GET',
    path: '/sms-campaigns/{sms_campaign_id}',
    tags: ['SMS Campaigns'],
    summary: 'Get SMS Campaign',
  })
  .input(
    z.object({
      sms_campaign_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
    z.object({
      sms_campaign_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      body: z.string().meta({ description: 'Your campaign message.' }),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
      list_id: z.number().meta({ description: 'Your list id.' }),
      name: z.string().meta({ description: 'Your campaign name.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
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
    z.object({
      sms_campaign_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
