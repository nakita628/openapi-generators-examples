import { os } from '@orpc/server'
import * as v from 'valibot'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

export const getProductsAddonproviders = os
  .route({
    method: 'GET',
    path: '/products/addonproviders',
    tags: ['all', 'products'],
    successDescription: 'getAddonProviders',
  })
  .output(v.array(ProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsAddonprovidersProviderId = os
  .route({
    method: 'GET',
    path: '/products/addonproviders/{provider_id}',
    tags: ['all', 'products'],
    successDescription: 'getAddonProvider',
  })
  .input(v.object({ provider_id: v.string() }))
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsAddonprovidersProviderIdVersions = os
  .route({
    method: 'GET',
    path: '/products/addonproviders/{provider_id}/versions',
    tags: ['all', 'products'],
    successDescription: 'Status 200',
  })
  .input(v.object({ provider_id: v.string() }))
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
  .input(v.object({ for: v.optional(v.string()) }))
  .output(v.array(InstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsInstancesTypeVersion = os
  .route({
    method: 'GET',
    path: '/products/instances/{type}-{version}',
    tags: ['all', 'products'],
    successDescription: 'getAvailableInstance',
  })
  .input(
    v.object({
      type: v.string(),
      version: v.string(),
      for: v.optional(v.string()),
      app: v.optional(v.string()),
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
    v.object({
      coupon: v.optional(v.string()),
      orgaId: v.optional(v.string()),
      currency: v.optional(v.string()),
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
  .output(v.array(ZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
