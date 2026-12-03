import { os } from '@orpc/server'
import {
  SendersAddDomainRequestSchema,
  SendersCheckDomainRequestSchema,
  SendersDeleteDomainRequestSchema,
  SendersDomainsRequestSchema,
  SendersDomainsResponseSchema,
  SendersInfoRequestSchema,
  SendersInfoResponseSchema,
  SendersListRequestSchema,
  SendersListResponseSchema,
  SendersSenderDomainSchema,
  SendersTimeSeriesRequestSchema,
  SendersTimeSeriesResponseSchema,
  SendersVerifyDomainRequestSchema,
  SendersVerifyDomainResponseSchema,
} from '../components'

export const postSendersList = os
  .route({
    method: 'POST',
    path: '/senders/list',
    tags: ['Senders'],
    summary: 'List senders used by this account',
    description: 'Return the senders that have tried to use this account.',
    successDescription: 'Success',
  })
  .input(SendersListRequestSchema)
  .output(SendersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersDomains = os
  .route({
    method: 'POST',
    path: '/senders/domains',
    tags: ['Senders'],
    summary: 'List sender domains',
    description: 'Returns the sender domains that have been added to this account.',
    successDescription: 'Success',
  })
  .input(SendersDomainsRequestSchema)
  .output(SendersDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersAddDomain = os
  .route({
    method: 'POST',
    path: '/senders/add-domain',
    tags: ['Senders'],
    summary: 'Add a sender domain',
    description:
      'Adds a sender domain to your account. Sender domains are added automatically as you send, but you can add them ahead of time.',
    successDescription: 'Success',
  })
  .input(SendersAddDomainRequestSchema)
  .output(SendersSenderDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersCheckDomain = os
  .route({
    method: 'POST',
    path: '/senders/check-domain',
    tags: ['Senders'],
    summary: 'Check domain SPF and DKIM',
    description:
      "Checks the SPF and DKIM settings for a domain. If it isn't already added to your account, it will be added automatically.",
    successDescription: 'Success',
  })
  .input(SendersCheckDomainRequestSchema)
  .output(SendersSenderDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersVerifyDomain = os
  .route({
    method: 'POST',
    path: '/senders/verify-domain',
    tags: ['Senders'],
    summary: 'Verify a sender domain by email',
    description: 'Sends a verification email in order to verify ownership of a domain.',
    successDescription: 'Success',
  })
  .input(SendersVerifyDomainRequestSchema)
  .output(SendersVerifyDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersInfo = os
  .route({
    method: 'POST',
    path: '/senders/info',
    tags: ['Senders'],
    summary: 'Get detailed information for a sender',
    description:
      'Return more detailed information about a single sender, including aggregates of recent stats.',
    successDescription: 'Success',
  })
  .input(SendersInfoRequestSchema)
  .output(SendersInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersTimeSeries = os
  .route({
    method: 'POST',
    path: '/senders/time-series',
    tags: ['Senders'],
    summary: 'Get hourly stats for a sender',
    description: 'Return the recent history (hourly stats for the last 30 days) for a sender.',
    successDescription: 'Success',
  })
  .input(SendersTimeSeriesRequestSchema)
  .output(SendersTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersDeleteDomain = os
  .route({
    method: 'POST',
    path: '/senders/delete-domain',
    tags: ['Senders'],
    summary: 'Delete a sender domain',
    description:
      'Deletes an unverified sender domain from your account. Verified domains cannot be deleted via API and require login confirmation.',
    successDescription: 'Success',
  })
  .input(SendersDeleteDomainRequestSchema)
  .output(SendersSenderDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
