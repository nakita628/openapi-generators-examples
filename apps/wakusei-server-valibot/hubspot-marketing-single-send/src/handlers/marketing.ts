import { os } from '@orpc/server'
import { EmailSendStatusViewSchema, PublicSingleSendRequestEggSchema } from '../components'

export const postMarketingEmailCampaigns202609SingleSend = os
  .route({
    method: 'POST',
    path: '/marketing/email-campaigns/2026-09/single-send',
    tags: ['Advanced'],
    summary: 'Send an email',
    description: 'Send a template email to a specific recipient.',
    successDescription: 'successful operation',
  })
  .input(PublicSingleSendRequestEggSchema)
  .output(EmailSendStatusViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
