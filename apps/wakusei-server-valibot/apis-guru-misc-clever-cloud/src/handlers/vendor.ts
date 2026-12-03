import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVendorApps = os
  .route({
    method: 'GET',
    path: '/vendor/apps',
    tags: ['all', 'vendor'],
    successDescription: 'listApps',
  })
  .input(
    v.object({
      offset: v.optional(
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
      ),
    }),
  )
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVendorAppsAddonId = os
  .route({
    method: 'GET',
    path: '/vendor/apps/{addonId}',
    tags: ['all', 'vendor'],
    successDescription: 'getApplicationInfo',
  })
  .input(v.object({ addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVendorAppsAddonId = os
  .route({
    method: 'PUT',
    path: '/vendor/apps/{addonId}',
    tags: ['all', 'vendor'],
    successDescription: 'editApplicationConfiguration',
  })
  .input(v.object({ addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVendorAppsAddonIdConsumptions = os
  .route({
    method: 'POST',
    path: '/vendor/apps/{addonId}/consumptions',
    tags: ['all', 'vendor'],
    successDescription: 'Status 200',
  })
  .input(v.object({ addonId: v.string(), cost: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVendorAppsAddonIdMigrationCallback = os
  .route({
    method: 'PUT',
    path: '/vendor/apps/{addonId}/migration_callback',
    tags: ['all', 'vendor'],
    successDescription: 'Status 200',
  })
  .input(
    v.object({
      addonId: v.string(),
      plan_id: v.optional(v.string()),
      region: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
