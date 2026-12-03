import { os } from '@orpc/server'
import * as z from 'zod'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

export const getProductsAddonproviders = os
  .route({
    method: 'GET',
    path: '/products/addonproviders',
    tags: ['all', 'products'],
    successDescription: 'getAddonProviders',
  })
  .output(z.array(ProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsAddonprovidersProviderId = os
  .route({
    method: 'GET',
    path: '/products/addonproviders/{provider_id}',
    tags: ['all', 'products'],
    successDescription: 'getAddonProvider',
  })
  .input(z.object({ provider_id: z.string() }))
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsAddonprovidersProviderIdVersions = os
  .route({
    method: 'GET',
    path: '/products/addonproviders/{provider_id}/versions',
    tags: ['all', 'products'],
    successDescription: 'Status 200',
  })
  .input(z.object({ provider_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsCountries = os
  .route({
    method: 'GET',
    path: '/products/countries',
    tags: ['all', 'products'],
    successDescription: 'getCountries',
  })
  .output(CountrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsCountrycodes = os
  .route({
    method: 'GET',
    path: '/products/countrycodes',
    tags: ['all', 'products'],
    successDescription: 'getCountryCodes',
  })
  .output(CountrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsInstances = os
  .route({
    method: 'GET',
    path: '/products/instances',
    tags: ['all', 'products'],
    successDescription: 'getAvailableInstances',
  })
  .input(z.object({ for: z.string().exactOptional() }))
  .output(z.array(InstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsInstancesTypeVersion = os
  .route({
    method: 'GET',
    path: '/products/instances/{type}-{version}',
    tags: ['all', 'products'],
    successDescription: 'getAvailableInstance',
  })
  .input(
    z.object({
      type: z.string(),
      version: z.string(),
      for: z.string().exactOptional(),
      app: z.string().exactOptional(),
    }),
  )
  .output(InstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsMfaKinds = os
  .route({
    method: 'GET',
    path: '/products/mfa_kinds',
    tags: ['all', 'products'],
    successDescription: 'Status 200',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsPackages = os
  .route({
    method: 'GET',
    path: '/products/packages',
    tags: ['all', 'products'],
    successDescription: 'getAvailablePackages',
  })
  .input(
    z.object({
      coupon: z.string().exactOptional(),
      orgaId: z.string().exactOptional(),
      currency: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsPrices = os
  .route({
    method: 'GET',
    path: '/products/prices',
    tags: ['all', 'products'],
    successDescription: 'getExchangeRates',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsZones = os
  .route({
    method: 'GET',
    path: '/products/zones',
    tags: ['all', 'products'],
    successDescription: 'getZones',
  })
  .output(z.array(ZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
