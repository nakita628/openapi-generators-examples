import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
} from '../components'

const t = initTRPC.create()

export const localizationsRouter = t.router({
  getLocalizations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      z.object({
        'organizationalBrandingLocalization-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      z.object({
        'organizationalBrandingLocalization-id': z.string(),
        body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
