import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
} from '../components'

const t = initTRPC.create()

export const localizationsRouter = t.router({
  getLocalizations: t.procedure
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
  postLocalizations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingLocalizationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsCount: t.procedure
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
  getLocalizationsOrganizationalBrandingLocalizationId: t.procedure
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
  deleteLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLocalizationsOrganizationalBrandingLocalizationId: t.procedure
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
  getLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organizationalBrandingLocalization-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
