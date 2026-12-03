import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OsAvailablePluginsResponseSchema,
  PgAvailableExtensionsResponseSchema,
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
} from '../components'

export const getTenantsTenantPrivatelinkAvailability = os
  .route({
    method: 'GET',
    path: '/tenants/{tenant}/privatelink-availability',
    tags: ['Cloud_platforms'],
    summary: 'List privatelink clouds and prices',
    description:
      '<p>Returns a list of cloud platforms supporting privatelink along with privatelink costs for specific cloud platforms.</p>',
    successDescription: 'Response',
  })
  .input(type({ tenant: type('string') }))
  .output(PublicPrivatelinkAvailabilityListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantsTenantStaticIpAvailability = os
  .route({
    method: 'GET',
    path: '/tenants/{tenant}/static-ip-availability',
    tags: ['Cloud_platforms'],
    summary: 'List static IP clouds and prices',
    description:
      '<p>Returns a list of cloud platforms supporting static IP addresses along with static IP addresses costs for specific cloud platforms.</p>',
    successDescription: 'Response',
  })
  .input(type({ tenant: type('string') }))
  .output(PublicStaticIPAvailabilityListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantsTenantOsAvailablePlugins = os
  .route({
    method: 'GET',
    path: '/tenants/{tenant}/os-available-plugins',
    tags: ['Service'],
    summary: 'List OpenSearch plugins available for this tenant grouped by OpenSearch version',
    successDescription: 'Response',
  })
  .input(type({ tenant: type('string') }))
  .output(OsAvailablePluginsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantsTenantPgAvailableExtensions = os
  .route({
    method: 'GET',
    path: '/tenants/{tenant}/pg-available-extensions',
    tags: ['Service'],
    summary: 'List PostgreSQL extensions available for this tenant grouped by PG version',
    successDescription: 'Response',
  })
  .input(type({ tenant: type('string') }))
  .output(PgAvailableExtensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
