import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema,
  MicrosoftGraphCertificateBasedAuthConfigurationSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionCollectionResponseSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphExtensionSchema,
  MicrosoftGraphOrganizationCollectionResponseSchema,
  MicrosoftGraphOrganizationSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
  MicrosoftGraphOrganizationalBrandingSchema,
} from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganization: t.procedure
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
                'deletedDateTime',
                'deletedDateTime desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'city',
                'city desc',
                'country',
                'country desc',
                'countryLetterCode',
                'countryLetterCode desc',
                'createdDateTime',
                'createdDateTime desc',
                'defaultUsageLocation',
                'defaultUsageLocation desc',
                'displayName',
                'displayName desc',
                'marketingNotificationEmails',
                'marketingNotificationEmails desc',
                'onPremisesLastSyncDateTime',
                'onPremisesLastSyncDateTime desc',
                'onPremisesSyncEnabled',
                'onPremisesSyncEnabled desc',
                'partnerTenantType',
                'partnerTenantType desc',
                'postalCode',
                'postalCode desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'privacyProfile',
                'privacyProfile desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'securityComplianceNotificationMails',
                'securityComplianceNotificationMails desc',
                'securityComplianceNotificationPhones',
                'securityComplianceNotificationPhones desc',
                'state',
                'state desc',
                'street',
                'street desc',
                'technicalNotificationMails',
                'technicalNotificationMails desc',
                'tenantType',
                'tenantType desc',
                'verifiedDomains',
                'verifiedDomains desc',
                'mobileDeviceManagementAuthority',
                'mobileDeviceManagementAuthority desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'assignedPlans',
                'businessPhones',
                'city',
                'country',
                'countryLetterCode',
                'createdDateTime',
                'defaultUsageLocation',
                'displayName',
                'marketingNotificationEmails',
                'onPremisesLastSyncDateTime',
                'onPremisesSyncEnabled',
                'partnerTenantType',
                'postalCode',
                'preferredLanguage',
                'privacyProfile',
                'provisionedPlans',
                'securityComplianceNotificationMails',
                'securityComplianceNotificationPhones',
                'state',
                'street',
                'technicalNotificationMails',
                'tenantType',
                'verifiedDomains',
                'mobileDeviceManagementAuthority',
                'branding',
                'certificateBasedAuthConfiguration',
                'extensions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'branding', 'certificateBasedAuthConfiguration', 'extensions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationCount: t.procedure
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
  postOrganizationMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isSyncedFromOnPremises: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(Schema.Array(MicrosoftGraphExtensionPropertySchema)),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphGetByIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          types: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(Schema.Array(MicrosoftGraphDirectoryObjectSchema)),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphValidateProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          entityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          mailNickname: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onBehalfOfUserId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'assignedPlans',
                'businessPhones',
                'city',
                'country',
                'countryLetterCode',
                'createdDateTime',
                'defaultUsageLocation',
                'displayName',
                'marketingNotificationEmails',
                'onPremisesLastSyncDateTime',
                'onPremisesSyncEnabled',
                'partnerTenantType',
                'postalCode',
                'preferredLanguage',
                'privacyProfile',
                'provisionedPlans',
                'securityComplianceNotificationMails',
                'securityComplianceNotificationPhones',
                'state',
                'street',
                'technicalNotificationMails',
                'tenantType',
                'verifiedDomains',
                'mobileDeviceManagementAuthority',
                'branding',
                'certificateBasedAuthConfiguration',
                'extensions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'branding', 'certificateBasedAuthConfiguration', 'extensions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.String, body: MicrosoftGraphOrganizationSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBranding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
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
  deleteOrganizationOrganizationIdBranding: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdBranding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          body: MicrosoftGraphOrganizationalBrandingSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingBackgroundImage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingBackgroundImage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingBannerLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingBannerLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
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
  postOrganizationOrganizationIdBrandingLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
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
  deleteOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'organizationalBrandingLocalization-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'organizationalBrandingLocalization-id': Schema.String,
            body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphOrganizationalBrandingLocalizationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'organizationalBrandingLocalization-id': Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'organizationalBrandingLocalization-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'organizationalBrandingLocalization-id': Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'organizationalBrandingLocalization-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'organizationalBrandingLocalization-id': Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'organizationalBrandingLocalization-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingSquareLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingSquareLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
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
                'certificateAuthorities',
                'certificateAuthorities desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'certificateAuthorities'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfigurationCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'organization-id': Schema.String,
            'certificateBasedAuthConfiguration-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'certificateAuthorities'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphCertificateBasedAuthConfigurationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdExtensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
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
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdExtensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.String, body: MicrosoftGraphExtensionSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdExtensionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          'extension-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.String, 'extension-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          'extension-id': Schema.String,
          body: MicrosoftGraphExtensionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          groupIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          securityEnabledOnly: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'organization-id': Schema.String,
          securityEnabledOnly: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphDirectoryObjectSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphSetMobileDeviceManagementAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'organization-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
