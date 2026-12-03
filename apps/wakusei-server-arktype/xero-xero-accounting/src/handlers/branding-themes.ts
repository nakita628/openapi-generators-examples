import { os } from '@orpc/server'
import { type } from 'arktype'
import { BrandingThemesSchema, PaymentServiceSchema, PaymentServicesSchema } from '../components'

export const getBrandingThemes = os
  .route({
    method: 'GET',
    path: '/BrandingThemes',
    tags: ['Accounting'],
    summary: 'Retrieves all the branding themes',
    successDescription: 'Success - return response of type BrandingThemes',
  })
  .output(BrandingThemesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingThemesBrandingThemeID = os
  .route({
    method: 'GET',
    path: '/BrandingThemes/{BrandingThemeID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific branding theme using a unique branding theme Id',
    successDescription: 'Success - return response of type BrandingThemes with one BrandingTheme',
  })
  .input(type({ BrandingThemeID: type('string.uuid') }))
  .output(BrandingThemesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingThemesBrandingThemeIDPaymentServices = os
  .route({
    method: 'GET',
    path: '/BrandingThemes/{BrandingThemeID}/PaymentServices',
    tags: ['Accounting'],
    summary: 'Retrieves the payment services for a specific branding theme',
    successDescription:
      'Success - return response of type PaymentServices array with 0 to N PaymentService',
  })
  .input(type({ BrandingThemeID: type('string.uuid') }))
  .output(PaymentServicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBrandingThemesBrandingThemeIDPaymentServices = os
  .route({
    method: 'POST',
    path: '/BrandingThemes/{BrandingThemeID}/PaymentServices',
    tags: ['Accounting'],
    summary: 'Creates a new custom payment service for a specific branding theme',
    successDescription:
      'Success - return response of type PaymentServices array with newly created PaymentService',
  })
  .input(
    type({
      BrandingThemeID: type('string.uuid'),
      'PaymentServices?': type(PaymentServiceSchema).array(),
    }),
  )
  .output(PaymentServicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
