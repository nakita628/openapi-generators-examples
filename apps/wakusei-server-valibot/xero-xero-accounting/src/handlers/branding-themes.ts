import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      BrandingThemeID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      BrandingThemeID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      BrandingThemeID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      PaymentServices: v.optional(v.array(PaymentServiceSchema)),
    }),
  )
  .output(PaymentServicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
