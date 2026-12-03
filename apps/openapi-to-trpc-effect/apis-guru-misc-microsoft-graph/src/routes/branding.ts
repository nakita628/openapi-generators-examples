import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
  MicrosoftGraphOrganizationalBrandingSchema,
} from '../components'

const t = initTRPC.create()

export const brandingRouter = t.router({
  getBranding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'localizations'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBranding: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingSchema))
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingLocalizations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingLocalizationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organizationalBrandingLocalization-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingLocalizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organizationalBrandingLocalization-id': Schema.String,
          body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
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
