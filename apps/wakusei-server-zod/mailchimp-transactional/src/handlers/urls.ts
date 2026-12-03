import { os } from '@orpc/server'
import {
  TrackingDomainSchema,
  UrlsAddTrackingDomainRequestSchema,
  UrlsCheckTrackingDomainRequestSchema,
  UrlsDeleteTrackingDomainRequestSchema,
  UrlsTrackingDomainsRequestSchema,
  UrlsTrackingDomainsResponseSchema,
} from '../components'

export const postUrlsTrackingDomains = os
  .route({
    method: 'POST',
    path: '/urls/tracking-domains',
    tags: ['URLs'],
    summary: 'Get tracking domains',
    description: 'Get the list of tracking domains set up for your account',
    successDescription: 'Success',
  })
  .input(UrlsTrackingDomainsRequestSchema)
  .output(UrlsTrackingDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUrlsAddTrackingDomain = os
  .route({
    method: 'POST',
    path: '/urls/add-tracking-domain',
    tags: ['URLs'],
    summary: 'Add tracking domain',
    description: 'Add a tracking domain to your account',
    successDescription: 'Success',
  })
  .input(UrlsAddTrackingDomainRequestSchema)
  .output(TrackingDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUrlsCheckTrackingDomain = os
  .route({
    method: 'POST',
    path: '/urls/check-tracking-domain',
    tags: ['URLs'],
    summary: 'Check tracking domain',
    description:
      'Checks the CNAME settings for a tracking domain. The domain must have been added already with the add-tracking-domain call',
    successDescription: 'Success',
  })
  .input(UrlsCheckTrackingDomainRequestSchema)
  .output(TrackingDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUrlsDeleteTrackingDomain = os
  .route({
    method: 'POST',
    path: '/urls/delete-tracking-domain',
    tags: ['URLs'],
    summary: 'Delete a tracking domain',
    description:
      'Deletes an unverified tracking domain from your account. Valid tracking domains cannot be deleted via API and require login confirmation.',
    successDescription: 'Success',
  })
  .input(UrlsDeleteTrackingDomainRequestSchema)
  .output(TrackingDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
