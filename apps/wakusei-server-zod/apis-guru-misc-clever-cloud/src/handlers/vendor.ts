import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVendorApps = os
  .route({
    method: 'GET',
    path: '/vendor/apps',
    tags: ['all', 'vendor'],
    successDescription: 'listApps',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVendorAppsAddonId = os
  .route({
    method: 'GET',
    path: '/vendor/apps/{addonId}',
    tags: ['all', 'vendor'],
    successDescription: 'getApplicationInfo',
  })
  .input(z.object({ addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVendorAppsAddonId = os
  .route({
    method: 'PUT',
    path: '/vendor/apps/{addonId}',
    tags: ['all', 'vendor'],
    successDescription: 'editApplicationConfiguration',
  })
  .input(z.object({ addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVendorAppsAddonIdConsumptions = os
  .route({
    method: 'POST',
    path: '/vendor/apps/{addonId}/consumptions',
    tags: ['all', 'vendor'],
    successDescription: 'Status 200',
  })
  .input(z.object({ addonId: z.string(), cost: z.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVendorAppsAddonIdMigrationCallback = os
  .route({
    method: 'PUT',
    path: '/vendor/apps/{addonId}/migration_callback',
    tags: ['all', 'vendor'],
    successDescription: 'Status 200',
  })
  .input(
    z.object({
      addonId: z.string(),
      plan_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
