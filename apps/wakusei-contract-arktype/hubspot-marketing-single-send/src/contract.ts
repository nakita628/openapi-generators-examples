import { oc } from '@orpc/contract'
import { EmailSendStatusViewSchema, PublicSingleSendRequestEggSchema } from './components'

export const contract = {
  postMarketingEmailCampaigns202609SingleSend: oc
    .route({
      method: 'POST',
      path: '/marketing/email-campaigns/2026-09/single-send',
      tags: ['Advanced'],
      summary: 'Send an email',
      description: 'Send a template email to a specific recipient.',
      successDescription: 'successful operation',
    })
    .input(PublicSingleSendRequestEggSchema)
    .output(EmailSendStatusViewSchema),
}
