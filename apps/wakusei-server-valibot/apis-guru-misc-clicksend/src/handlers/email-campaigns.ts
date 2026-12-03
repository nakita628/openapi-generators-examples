import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({
        from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
        from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
        list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
        name: v.pipe(v.string(), v.description('The name of the sender.')),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
        ),
        subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
        template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
      }),
      v.metadata({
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
    ),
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
    v.pipe(
      v.object({
        from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
        from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
        list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
        name: v.pipe(v.string(), v.description('The name of the sender.')),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
        ),
        subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
        template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
      }),
      v.metadata({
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
    ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailCampaignsEmailCampaignId = os
  .route({
    method: 'GET',
    path: '/email-campaigns/{email_campaign_id}',
    tags: ['Email Marketing'],
    summary: 'Get Specific Email Campaign',
  })
  .input(
    v.object({
      email_campaign_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      email_campaign_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      from_email_address_id: v.optional(
        v.pipe(v.number(), v.description('The allowed email address id.')),
      ),
      from_name: v.optional(
        v.pipe(v.string(), v.description('The name that will appear on the email.')),
      ),
      list_id: v.optional(v.pipe(v.number(), v.description('The list id you want to access.'))),
      name: v.optional(v.pipe(v.string(), v.description('The name of the sender.'))),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      subject: v.optional(v.pipe(v.string(), v.description('The subject of the email campaign.'))),
      template_id: v.optional(
        v.pipe(v.number(), v.description('The template id you want to use.')),
      ),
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
    v.object({
      email_campaign_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
