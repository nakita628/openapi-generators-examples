import { os } from '@orpc/server'
import {
  InboundAddDomainRequestSchema,
  InboundAddRouteRequestSchema,
  InboundCheckDomainRequestSchema,
  InboundDeleteDomainRequestSchema,
  InboundDeleteRouteRequestSchema,
  InboundDomainSchema,
  InboundDomainsRequestSchema,
  InboundDomainsResponseSchema,
  InboundRouteSchema,
  InboundRoutesRequestSchema,
  InboundRoutesResponseSchema,
  InboundSendRawRequestSchema,
  InboundSendRawResponseSchema,
  InboundUpdateRouteRequestSchema,
} from '../components'

export const postInboundDomains = os
  .route({
    method: 'POST',
    path: '/inbound/domains',
    tags: ['Inbound'],
    summary: 'List inbound domains',
    description: 'List the domains that have been configured for inbound delivery.',
    successDescription: 'Success',
  })
  .input(InboundDomainsRequestSchema)
  .output(InboundDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundAddDomain = os
  .route({
    method: 'POST',
    path: '/inbound/add-domain',
    tags: ['Inbound'],
    summary: 'Add inbound domain',
    description: 'Add an inbound domain to your account.',
    successDescription: 'Success',
  })
  .input(InboundAddDomainRequestSchema)
  .output(InboundDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundCheckDomain = os
  .route({
    method: 'POST',
    path: '/inbound/check-domain',
    tags: ['Inbound'],
    summary: 'Check domain settings',
    description:
      'Check the MX settings for an inbound domain. The domain must have already been added with the add-domain call.',
    successDescription: 'Success',
  })
  .input(InboundCheckDomainRequestSchema)
  .output(InboundDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundDeleteDomain = os
  .route({
    method: 'POST',
    path: '/inbound/delete-domain',
    tags: ['Inbound'],
    summary: 'Delete inbound domain',
    description:
      'Delete an inbound domain from the account. All mail will stop routing for this domain immediately.',
    successDescription: 'Success',
  })
  .input(InboundDeleteDomainRequestSchema)
  .output(InboundDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundRoutes = os
  .route({
    method: 'POST',
    path: '/inbound/routes',
    tags: ['Inbound'],
    summary: 'List mailbox routes',
    description: 'List the mailbox routes defined for an inbound domain.',
    successDescription: 'Success',
  })
  .input(InboundRoutesRequestSchema)
  .output(InboundRoutesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundAddRoute = os
  .route({
    method: 'POST',
    path: '/inbound/add-route',
    tags: ['Inbound'],
    summary: 'Add mailbox route',
    description: 'Add a new mailbox route to an inbound domain.',
    successDescription: 'Success',
  })
  .input(InboundAddRouteRequestSchema)
  .output(InboundRouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundUpdateRoute = os
  .route({
    method: 'POST',
    path: '/inbound/update-route',
    tags: ['Inbound'],
    summary: 'Update mailbox route',
    description:
      'Update the pattern or webhook of an existing inbound mailbox route. If null is provided for any fields, the values will remain unchanged.',
    successDescription: 'Success',
  })
  .input(InboundUpdateRouteRequestSchema)
  .output(InboundRouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundDeleteRoute = os
  .route({
    method: 'POST',
    path: '/inbound/delete-route',
    tags: ['Inbound'],
    summary: 'Delete mailbox route',
    description: 'Delete an existing inbound mailbox route.',
    successDescription: 'Success',
  })
  .input(InboundDeleteRouteRequestSchema)
  .output(InboundRouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundSendRaw = os
  .route({
    method: 'POST',
    path: '/inbound/send-raw',
    tags: ['Inbound'],
    summary: 'Send mime document',
    description:
      'Take a raw MIME document destined for a domain with inbound domains set up, and send it to the inbound hook exactly as if it had been sent over SMTP.',
    successDescription: 'Success',
  })
  .input(InboundSendRawRequestSchema)
  .output(InboundSendRawResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
