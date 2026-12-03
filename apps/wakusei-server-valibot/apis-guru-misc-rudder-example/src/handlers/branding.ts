import { os } from '@orpc/server'
import * as v from 'valibot'
import { BrandingConfSchema } from '../components'

export const getBranding = os
  .route({
    method: 'GET',
    path: '/branding',
    tags: ['🧩 Branding'],
    summary: 'Get branding configuration',
    description: 'Get all web interface customization parameters',
    successDescription: 'Branding configuration',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('getBrandingConf'), v.description('The id of the action')),
      data: v.object({ branding: BrandingConfSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBranding = os
  .route({
    method: 'POST',
    path: '/branding',
    tags: ['🧩 Branding'],
    summary: 'Update web interface customization',
    description: 'change color, logo, label etc.',
    successDescription: 'Updated',
  })
  .input(BrandingConfSchema)
  .output(
    v.object({
      action: v.pipe(v.literal('updateBRandingConf'), v.description('The id of the action')),
      data: v.object({ branding: BrandingConfSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBrandingReload = os
  .route({
    method: 'POST',
    path: '/branding/reload',
    tags: ['🧩 Branding'],
    summary: 'Reload branding file',
    description: 'Reload the configuration from file',
    successDescription: 'Branding configuration',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('getBrandingConf'), v.description('The id of the action')),
      data: v.object({ branding: BrandingConfSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
