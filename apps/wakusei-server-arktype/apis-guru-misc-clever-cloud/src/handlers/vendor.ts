import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationSchema } from '../components'

export const postVendorAddons = os
  .route({
    method: 'POST',
    path: '/vendor//addons',
    tags: ['all', 'addons', 'vendor'],
    successDescription: 'Status 200',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVendorAppsAddonIdLogscollector = os
  .route({
    method: 'GET',
    path: '/vendor//apps/{addonId}/logscollector',
    tags: ['all', 'vendor'],
    successDescription: 'Status 200',
  })
  .input(type({ addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVendorApps = os
  .route({
    method: 'GET',
    path: '/vendor/apps',
    tags: ['all', 'vendor'],
    successDescription: 'listApps',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVendorAppsAddonId = os
  .route({
    method: 'GET',
    path: '/vendor/apps/{addonId}',
    tags: ['all', 'vendor'],
    successDescription: 'getApplicationInfo',
  })
  .input(type({ addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVendorAppsAddonId = os
  .route({
    method: 'PUT',
    path: '/vendor/apps/{addonId}',
    tags: ['all', 'vendor'],
    successDescription: 'editApplicationConfiguration',
  })
  .input(type({ addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVendorAppsAddonIdConsumptions = os
  .route({
    method: 'POST',
    path: '/vendor/apps/{addonId}/consumptions',
    tags: ['all', 'vendor'],
    successDescription: 'Status 200',
  })
  .input(type({ addonId: type('string'), cost: type('number') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVendorAppsAddonIdMigrationCallback = os
  .route({
    method: 'PUT',
    path: '/vendor/apps/{addonId}/migration_callback',
    tags: ['all', 'vendor'],
    successDescription: 'Status 200',
  })
  .input(type({ addonId: type('string'), 'plan_id?': type('string'), 'region?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
