import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphOrganizationalBrandingLocalizationSchema } from '../components'

export const getLocalizations = os
  .route({
    method: 'GET',
    path: '/localizations',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Get entities from localizations',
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

export const postLocalizations = os
  .route({
    method: 'POST',
    path: '/localizations',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Add new entity to localizations',
    successStatus: 201,
  })
  .input(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocalizationsCount = os
  .route({
    method: 'GET',
    path: '/localizations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocalizationsOrganizationalBrandingLocalizationId = os
  .route({
    method: 'GET',
    path: '/localizations/{organizationalBrandingLocalization-id}',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Get entity from localizations by key',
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

export const deleteLocalizationsOrganizationalBrandingLocalizationId = os
  .route({
    method: 'DELETE',
    path: '/localizations/{organizationalBrandingLocalization-id}',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Delete entity from localizations',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLocalizationsOrganizationalBrandingLocalizationId = os
  .route({
    method: 'PATCH',
    path: '/localizations/{organizationalBrandingLocalization-id}',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Update entity in localizations',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage = os
  .route({
    method: 'GET',
    path: '/localizations/{organizationalBrandingLocalization-id}/backgroundImage',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Get backgroundImage for organizationalBrandingLocalization from localizations',
    description:
      'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage = os
  .route({
    method: 'PUT',
    path: '/localizations/{organizationalBrandingLocalization-id}/backgroundImage',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Update backgroundImage for organizationalBrandingLocalization in localizations',
    description:
      'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocalizationsOrganizationalBrandingLocalizationIdBannerLogo = os
  .route({
    method: 'GET',
    path: '/localizations/{organizationalBrandingLocalization-id}/bannerLogo',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Get bannerLogo for organizationalBrandingLocalization from localizations',
    description:
      'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLocalizationsOrganizationalBrandingLocalizationIdBannerLogo = os
  .route({
    method: 'PUT',
    path: '/localizations/{organizationalBrandingLocalization-id}/bannerLogo',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Update bannerLogo for organizationalBrandingLocalization in localizations',
    description:
      'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocalizationsOrganizationalBrandingLocalizationIdSquareLogo = os
  .route({
    method: 'GET',
    path: '/localizations/{organizationalBrandingLocalization-id}/squareLogo',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Get squareLogo for organizationalBrandingLocalization from localizations',
    description:
      'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLocalizationsOrganizationalBrandingLocalizationIdSquareLogo = os
  .route({
    method: 'PUT',
    path: '/localizations/{organizationalBrandingLocalization-id}/squareLogo',
    tags: ['localizations.organizationalBrandingLocalization'],
    summary: 'Update squareLogo for organizationalBrandingLocalization in localizations',
    description:
      'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
