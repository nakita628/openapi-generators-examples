import { os } from '@orpc/server'
import { type } from 'arktype'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

export const getProductsAddonproviders = os
  .route({
    method: 'GET',
    path: '/products/addonproviders',
    tags: ['all', 'products'],
    successDescription: 'getAddonProviders',
  })
  .output(type(ProviderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsAddonprovidersProviderId = os
  .route({
    method: 'GET',
    path: '/products/addonproviders/{provider_id}',
    tags: ['all', 'products'],
    successDescription: 'getAddonProvider',
  })
  .input(type({ provider_id: type('string') }))
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsAddonprovidersProviderIdVersions = os
  .route({
    method: 'GET',
    path: '/products/addonproviders/{provider_id}/versions',
    tags: ['all', 'products'],
    successDescription: 'Status 200',
  })
  .input(type({ provider_id: type('string') }))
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
  .input(type({ 'for?': type('string') }))
  .output(type(InstanceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsInstancesTypeVersion = os
  .route({
    method: 'GET',
    path: '/products/instances/{type}-{version}',
    tags: ['all', 'products'],
    successDescription: 'getAvailableInstance',
  })
  .input(
    type({
      type: type('string'),
      version: type('string'),
      'for?': type('string'),
      'app?': type('string'),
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
    type({ 'coupon?': type('string'), 'orgaId?': type('string'), 'currency?': type('string') }),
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
  .output(type(ZoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
