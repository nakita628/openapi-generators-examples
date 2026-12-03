import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionResponseSmtpApiTokenViewForwardPagingSchema,
  EmailSendStatusViewSchema,
  PublicSingleSendRequestEggSchema,
  SmtpApiTokenRequestEggSchema,
  SmtpApiTokenViewSchema,
} from '../components'

export const postMarketingTransactional202609SingleEmailSend = os
  .route({
    method: 'POST',
    path: '/marketing/transactional/2026-09/single-email/send',
    tags: ['Send transactional email'],
    summary: 'Send a single send transactional email asynchronously.',
    description:
      'Asynchronously send a transactional email. Returns the status of the email send with a statusId that can be used to continuously query for the status using the Email Send Status API.',
    successDescription: 'successful operation',
  })
  .input(PublicSingleSendRequestEggSchema)
  .output(EmailSendStatusViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingTransactional202609SmtpTokens = os
  .route({
    method: 'GET',
    path: '/marketing/transactional/2026-09/smtp-tokens',
    tags: ['SMTP Tokens'],
    summary: 'Query SMTP API tokens by campaign name or an emailCampaignId.',
    description:
      'Query multiple SMTP API tokens by campaign name or a single token by emailCampaignId.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      campaignName: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      emailCampaignId: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponseSmtpApiTokenViewForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingTransactional202609SmtpTokens = os
  .route({
    method: 'POST',
    path: '/marketing/transactional/2026-09/smtp-tokens',
    tags: ['SMTP Tokens'],
    summary: 'Create a SMTP API token.',
    description: 'Create a SMTP API token.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SmtpApiTokenRequestEggSchema)
  .output(SmtpApiTokenViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingTransactional202609SmtpTokensTokenId = os
  .route({
    method: 'GET',
    path: '/marketing/transactional/2026-09/smtp-tokens/{tokenId}',
    tags: ['SMTP Tokens'],
    summary: 'Query a single token by ID.',
    description: 'Query a single token by ID.',
    successDescription: 'successful operation',
  })
  .input(v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(SmtpApiTokenViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingTransactional202609SmtpTokensTokenId = os
  .route({
    method: 'DELETE',
    path: '/marketing/transactional/2026-09/smtp-tokens/{tokenId}',
    tags: ['SMTP Tokens'],
    summary: 'Delete a single token by ID.',
    description: 'Delete a single token by ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingTransactional202609SmtpTokensTokenIdPasswordReset = os
  .route({
    method: 'POST',
    path: '/marketing/transactional/2026-09/smtp-tokens/{tokenId}/password-reset',
    tags: ['SMTP Tokens'],
    summary: 'Reset the password of an existing token.',
    description:
      'Allows the creation of a replacement password for a given token. Once the password is successfully reset, the old password for the token will be invalid.',
    successDescription: 'successful operation',
  })
  .input(v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(SmtpApiTokenViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
