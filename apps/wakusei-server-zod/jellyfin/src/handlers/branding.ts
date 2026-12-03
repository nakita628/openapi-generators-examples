import { os } from '@orpc/server'
import * as z from 'zod'
import { BrandingOptionsDtoSchema, ImageFormatSchema } from '../components'

export const getBrandingConfiguration = os
  .route({
    method: 'GET',
    path: '/Branding/Configuration',
    tags: ['Branding'],
    summary: 'Gets branding configuration.',
    successDescription: 'Branding configuration returned.',
  })
  .output(BrandingOptionsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingCss = os
  .route({
    method: 'GET',
    path: '/Branding/Css',
    tags: ['Branding'],
    summary: 'Gets branding css.',
    successDescription: 'Branding css returned.',
  })
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingCssCss = os
  .route({
    method: 'GET',
    path: '/Branding/Css.css',
    tags: ['Branding'],
    summary: 'Gets branding css.',
    successDescription: 'Branding css returned.',
  })
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingSplashscreen = os
  .route({
    method: 'GET',
    path: '/Branding/Splashscreen',
    tags: ['Image'],
    summary: 'Generates or gets the splashscreen.',
    successDescription: 'Splashscreen returned successfully.',
  })
  .input(z.object({ tag: z.string().exactOptional(), format: ImageFormatSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBrandingSplashscreen = os
  .route({
    method: 'POST',
    path: '/Branding/Splashscreen',
    tags: ['Image'],
    summary:
      'Uploads a custom splashscreen.\nThe body is expected to the image contents base64 encoded.',
    successStatus: 204,
    successDescription: 'Successfully uploaded new splashscreen.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBrandingSplashscreen = os
  .route({
    method: 'DELETE',
    path: '/Branding/Splashscreen',
    tags: ['Image'],
    summary: 'Delete a custom splashscreen.',
    successStatus: 204,
    successDescription: 'Successfully deleted the custom splashscreen.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
