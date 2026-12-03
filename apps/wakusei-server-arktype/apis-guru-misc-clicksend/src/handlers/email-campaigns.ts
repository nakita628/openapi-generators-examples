import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      from_email_address_id: type('number').describe('The allowed email address id.'),
      from_name: type('string').describe('The name that will appear on the email.'),
      list_id: type('number').describe('The list id you want to access.'),
      name: type('string').describe('The name of the sender.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      subject: type('string').describe('The subject of the email campaign.'),
      template_id: type('number').describe('The template id you want to use.'),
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
    type({
      from_email_address_id: type('number').describe('The allowed email address id.'),
      from_name: type('string').describe('The name that will appear on the email.'),
      list_id: type('number').describe('The list id you want to access.'),
      name: type('string').describe('The name of the sender.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      subject: type('string').describe('The subject of the email campaign.'),
      template_id: type('number').describe('The template id you want to use.'),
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

export const getEmailCampaignsEmailCampaignId = os
  .route({
    method: 'GET',
    path: '/email-campaigns/{email_campaign_id}',
    tags: ['Email Marketing'],
    summary: 'Get Specific Email Campaign',
  })
  .input(
    type({
      email_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      email_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'from_email_address_id?': type('number').describe('The allowed email address id.'),
      'from_name?': type('string').describe('The name that will appear on the email.'),
      'list_id?': type('number').describe('The list id you want to access.'),
      'name?': type('string').describe('The name of the sender.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'subject?': type('string').describe('The subject of the email campaign.'),
      'template_id?': type('number').describe('The template id you want to use.'),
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
    type({
      email_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
