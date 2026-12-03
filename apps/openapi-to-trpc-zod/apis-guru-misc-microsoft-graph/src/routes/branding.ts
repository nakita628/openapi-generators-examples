import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
  MicrosoftGraphOrganizationalBrandingSchema,
} from '../components'

const t = initTRPC.create()

export const brandingRouter = t.router({
  getBranding: t.procedure
    .input(
      z.object({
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
              'localizations',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'localizations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBranding: t.procedure
    .input(MicrosoftGraphOrganizationalBrandingSchema)
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingBackgroundImage: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBrandingBackgroundImage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingBannerLogo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBrandingBannerLogo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingLocalizations: t.procedure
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
  postBrandingLocalizations: t.procedure
    .input(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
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
  deleteBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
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
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(z.object({ 'organizationalBrandingLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingSquareLogo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBrandingSquareLogo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
