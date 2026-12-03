import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
} from '../components'

const t = initTRPC.create()

export const localizationsRouter = t.router({
  getLocalizations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocalizations: t.procedure
    .input(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      v.object({
        'organizationalBrandingLocalization-id': v.string(),
        $select: v.optional(
          v.pipe(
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
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      v.object({
        'organizationalBrandingLocalization-id': v.string(),
        body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(v.object({ 'organizationalBrandingLocalization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
