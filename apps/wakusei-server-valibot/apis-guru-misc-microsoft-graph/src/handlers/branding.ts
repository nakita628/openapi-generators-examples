import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
  MicrosoftGraphOrganizationalBrandingSchema,
} from '../components'

export const getBranding = os
  .route({
    method: 'GET',
    path: '/branding',
    tags: ['branding.organizationalBranding'],
    summary: 'Get branding',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'backgroundColor',
              'backgroundImage',
              'backgroundImageRelativeUrl',
              'bannerLogo',
              'bannerLogoRelativeUrl',
              'cdnList',
              'signInPageText',
              'squareLogo',
              'squareLogoRelativeUrl',
              'usernameHintText',
              'localizations',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'localizations'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBranding = os
  .route({
    method: 'PATCH',
    path: '/branding',
    tags: ['branding.organizationalBranding'],
    summary: 'Update branding',
  })
  .input(MicrosoftGraphOrganizationalBrandingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingBackgroundImage = os
  .route({
    method: 'GET',
    path: '/branding/backgroundImage',
    tags: ['branding.organizationalBranding'],
    summary: 'Get backgroundImage for organizationalBranding from branding',
    description:
      'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrandingBackgroundImage = os
  .route({
    method: 'PUT',
    path: '/branding/backgroundImage',
    tags: ['branding.organizationalBranding'],
    summary: 'Update backgroundImage for organizationalBranding in branding',
    description:
      'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingBannerLogo = os
  .route({
    method: 'GET',
    path: '/branding/bannerLogo',
    tags: ['branding.organizationalBranding'],
    summary: 'Get bannerLogo for organizationalBranding from branding',
    description:
      'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrandingBannerLogo = os
  .route({
    method: 'PUT',
    path: '/branding/bannerLogo',
    tags: ['branding.organizationalBranding'],
    summary: 'Update bannerLogo for organizationalBranding in branding',
    description:
      'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingLocalizations = os
  .route({
    method: 'GET',
    path: '/branding/localizations',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'List localizations',
    description: 'Retrieve all localization branding objects, including the default branding.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'backgroundColor',
              'backgroundColor desc',
              'backgroundImage',
              'backgroundImage desc',
              'backgroundImageRelativeUrl',
              'backgroundImageRelativeUrl desc',
              'bannerLogo',
              'bannerLogo desc',
              'bannerLogoRelativeUrl',
              'bannerLogoRelativeUrl desc',
              'cdnList',
              'cdnList desc',
              'signInPageText',
              'signInPageText desc',
              'squareLogo',
              'squareLogo desc',
              'squareLogoRelativeUrl',
              'squareLogoRelativeUrl desc',
              'usernameHintText',
              'usernameHintText desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'backgroundColor',
              'backgroundImage',
              'backgroundImageRelativeUrl',
              'bannerLogo',
              'bannerLogoRelativeUrl',
              'cdnList',
              'signInPageText',
              'squareLogo',
              'squareLogoRelativeUrl',
              'usernameHintText',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBrandingLocalizations = os
  .route({
    method: 'POST',
    path: '/branding/localizations',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Create organizationalBrandingLocalization',
    description:
      "Create a new organizationalBrandingLocalization object. This creates a localized branding and at the same time, the default branding if it doesn't exist. The default branding is created only once. It's loaded when a localized branding isn't configured for the user's browser language. To retrieve the default branding, see Get branding.",
    successStatus: 201,
  })
  .input(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingLocalizationsCount = os
  .route({
    method: 'GET',
    path: '/branding/localizations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingLocalizationsOrganizationalBrandingLocalizationId = os
  .route({
    method: 'GET',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Get localizations from branding',
    description: 'Add different branding based on a locale.',
  })
  .input(
    v.object({
      'organizationalBrandingLocalization-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'backgroundColor',
              'backgroundImage',
              'backgroundImageRelativeUrl',
              'bannerLogo',
              'bannerLogoRelativeUrl',
              'cdnList',
              'signInPageText',
              'squareLogo',
              'squareLogoRelativeUrl',
              'usernameHintText',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBrandingLocalizationsOrganizationalBrandingLocalizationId = os
  .route({
    method: 'DELETE',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Delete navigation property localizations for branding',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBrandingLocalizationsOrganizationalBrandingLocalizationId = os
  .route({
    method: 'PATCH',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Update the navigation property localizations in branding',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage = os
  .route({
    method: 'GET',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}/backgroundImage',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Get backgroundImage for the navigation property localizations from branding',
    description:
      'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage = os
  .route({
    method: 'PUT',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}/backgroundImage',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Update backgroundImage for the navigation property localizations in branding',
    description:
      'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo = os
  .route({
    method: 'GET',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}/bannerLogo',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Get bannerLogo for the navigation property localizations from branding',
    description:
      'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo = os
  .route({
    method: 'PUT',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}/bannerLogo',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Update bannerLogo for the navigation property localizations in branding',
    description:
      'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo = os
  .route({
    method: 'GET',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}/squareLogo',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Get squareLogo for the navigation property localizations from branding',
    description:
      'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo = os
  .route({
    method: 'PUT',
    path: '/branding/localizations/{organizationalBrandingLocalization-id}/squareLogo',
    tags: ['branding.organizationalBrandingLocalization'],
    summary: 'Update squareLogo for the navigation property localizations in branding',
    description:
      'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandingSquareLogo = os
  .route({
    method: 'GET',
    path: '/branding/squareLogo',
    tags: ['branding.organizationalBranding'],
    summary: 'Get squareLogo for organizationalBranding from branding',
    description:
      'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrandingSquareLogo = os
  .route({
    method: 'PUT',
    path: '/branding/squareLogo',
    tags: ['branding.organizationalBranding'],
    summary: 'Update squareLogo for organizationalBranding in branding',
    description:
      'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
