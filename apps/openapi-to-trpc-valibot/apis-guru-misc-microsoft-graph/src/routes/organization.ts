import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist(['*', 'branding', 'certificateBasedAuthConfiguration', 'extensions']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphOrganizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganization: t.procedure
    .input(MicrosoftGraphOrganizationSchema)
    .output(MicrosoftGraphOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(v.object({ isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false) }))
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(MicrosoftGraphExtensionPropertySchema) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphGetByIds: t.procedure
    .input(
      v.partial(v.object({ ids: v.array(v.string()), types: v.array(v.nullable(v.string())) })),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(MicrosoftGraphDirectoryObjectSchema) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphValidateProperties: t.procedure
    .input(
      v.partial(
        v.object({
          displayName: v.nullable(v.string()),
          entityType: v.nullable(v.string()),
          mailNickname: v.nullable(v.string()),
          onBehalfOfUserId: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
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
      v.object({
        'organization-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'branding', 'certificateBasedAuthConfiguration', 'extensions']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationId: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationId: t.procedure
    .input(v.object({ 'organization-id': v.string(), body: MicrosoftGraphOrganizationSchema }))
    .output(MicrosoftGraphOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBranding: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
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
                'localizations',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'localizations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdBranding: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdBranding: t.procedure
    .input(
      v.object({ 'organization-id': v.string(), body: MicrosoftGraphOrganizationalBrandingSchema }),
    )
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingBackgroundImage: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingBackgroundImage: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingBannerLogo: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingBannerLogo: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizations: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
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
    .output(MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBrandingLocalizations: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizationsCount: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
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
  deleteOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'organizationalBrandingLocalization-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'organizationalBrandingLocalization-id': v.string(),
          body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
        }),
      )
      .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'organizationalBrandingLocalization-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'organizationalBrandingLocalization-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'organizationalBrandingLocalization-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'organizationalBrandingLocalization-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'organizationalBrandingLocalization-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'organizationalBrandingLocalization-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingSquareLogo: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingSquareLogo: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfiguration: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'certificateAuthorities',
                'certificateAuthorities desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'certificateAuthorities'])),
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
    .output(MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfigurationCount: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId:
    t.procedure
      .input(
        v.object({
          'organization-id': v.string(),
          'certificateBasedAuthConfiguration-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'certificateAuthorities'])),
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
      .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdExtensions: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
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
    .output(MicrosoftGraphExtensionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdExtensions: t.procedure
    .input(v.object({ 'organization-id': v.string(), body: MicrosoftGraphExtensionSchema }))
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdExtensionsCount: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        'extension-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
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
    .output(MicrosoftGraphExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(v.object({ 'organization-id': v.string(), 'extension-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        'extension-id': v.string(),
        body: MicrosoftGraphExtensionSchema,
      }),
    )
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(v.object({ 'organization-id': v.string(), groupIds: v.optional(v.array(v.string())) }))
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(v.object({ 'organization-id': v.string(), ids: v.optional(v.array(v.string())) }))
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        securityEnabledOnly: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      v.object({
        'organization-id': v.string(),
        securityEnabledOnly: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphRestore: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .output(v.union([MicrosoftGraphDirectoryObjectSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphSetMobileDeviceManagementAuthority: t.procedure
    .input(v.object({ 'organization-id': v.string() }))
    .output(
      v.partial(
        v.object({
          value: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
