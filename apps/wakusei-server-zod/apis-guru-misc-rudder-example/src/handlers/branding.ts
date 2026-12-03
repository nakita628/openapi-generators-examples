import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      action: z.literal('getBrandingConf').meta({ description: 'The id of the action' }),
      data: z.object({ branding: BrandingConfSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('updateBRandingConf').meta({ description: 'The id of the action' }),
      data: z.object({ branding: BrandingConfSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('getBrandingConf').meta({ description: 'The id of the action' }),
      data: z.object({ branding: BrandingConfSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
