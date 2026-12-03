import { os } from '@orpc/server'
import * as z from 'zod'

export const getEmailCampaigns = os
  .route({
    method: 'GET',
    path: '/email-campaigns',
    tags: ['Email Marketing'],
    summary: 'Get All Email Campaigns',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailCampaignsPrice = os
  .route({
    method: 'POST',
    path: '/email-campaigns/price',
    tags: ['Email Marketing'],
    summary: 'Calculate Price',
  })
  .input(
    z
      .object({
        from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
        from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
        list_id: z.number().meta({ description: 'The list id you want to access.' }),
        name: z.string().meta({ description: 'The name of the sender.' }),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        subject: z.string().meta({ description: 'The subject of the email campaign.' }),
        template_id: z.number().meta({ description: 'The template id you want to use.' }),
      })
      .meta({
        examples: [
          {
            body: '<p>This is a test</p>',
            from_email_address_id: 2,
            from_name: 'From name',
            list_id: 456,
            name: 'John Doe',
            subject: 'Lorem Ipsum',
            template_id: 31,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailCampaignsSend = os
  .route({
    method: 'POST',
    path: '/email-campaigns/send',
    tags: ['Email Marketing'],
    summary: 'Create Email Campaign',
  })
  .input(
    z
      .object({
        from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
        from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
        list_id: z.number().meta({ description: 'The list id you want to access.' }),
        name: z.string().meta({ description: 'The name of the sender.' }),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        subject: z.string().meta({ description: 'The subject of the email campaign.' }),
        template_id: z.number().meta({ description: 'The template id you want to use.' }),
      })
      .meta({
        examples: [
          {
            body: '<p>This is a test</p>',
            from_email_address_id: 2,
            from_name: 'From name',
            list_id: 456,
            name: 'John Doe',
            subject: 'Lorem Ipsum',
            template_id: 31,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailCampaignsCampaignIdHistory = os
  .route({
    method: 'GET',
    path: '/email-campaigns/{campaign_id}/history',
    tags: ['Email Marketing'],
    summary: 'Get Specific Email Campaign History',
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

export const getEmailCampaignsEmailCampaignId = os
  .route({
    method: 'GET',
    path: '/email-campaigns/{email_campaign_id}',
    tags: ['Email Marketing'],
    summary: 'Get Specific Email Campaign',
  })
  .input(
    z.object({
      email_campaign_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmailCampaignsEmailCampaignId = os
  .route({
    method: 'PUT',
    path: '/email-campaigns/{email_campaign_id}',
    tags: ['Email Marketing'],
    summary: 'Update Email Campaign',
  })
  .input(
    z.object({
      email_campaign_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      from_email_address_id: z
        .number()
        .meta({ description: 'The allowed email address id.' })
        .exactOptional(),
      from_name: z
        .string()
        .meta({ description: 'The name that will appear on the email.' })
        .exactOptional(),
      list_id: z.number().meta({ description: 'The list id you want to access.' }).exactOptional(),
      name: z.string().meta({ description: 'The name of the sender.' }).exactOptional(),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      subject: z
        .string()
        .meta({ description: 'The subject of the email campaign.' })
        .exactOptional(),
      template_id: z
        .number()
        .meta({ description: 'The template id you want to use.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmailCampaignsEmailCampaignIdCancel = os
  .route({
    method: 'PUT',
    path: '/email-campaigns/{email_campaign_id}/cancel',
    tags: ['Email Marketing'],
    summary: 'Cancel Email Campaign',
  })
  .input(
    z.object({
      email_campaign_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
