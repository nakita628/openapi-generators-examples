import { os } from '@orpc/server'
import { type } from 'arktype'
import { BrandingOptionsSchema } from '../components'

export const getBrandingConfiguration = os
  .route({
    method: 'GET',
    path: '/Branding/Configuration',
    tags: ['Branding'],
    summary: 'Gets branding configuration.',
    successDescription: 'Branding configuration returned.',
  })
  .output(BrandingOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingCss = os
  .route({
    method: 'GET',
    path: '/Branding/Css',
    tags: ['Branding'],
    summary: 'Gets branding css.',
    successDescription: 'Branding css returned.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingCssCss = os
  .route({
    method: 'GET',
    path: '/Branding/Css.css',
    tags: ['Branding'],
    summary: 'Gets branding css.',
    successDescription: 'Branding css returned.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
