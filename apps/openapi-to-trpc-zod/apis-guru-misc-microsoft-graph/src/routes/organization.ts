import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'branding', 'certificateBasedAuthConfiguration', 'extensions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(
      z.object({ isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional() }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(MicrosoftGraphExtensionPropertySchema).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphGetByIds: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()).exactOptional(),
        types: z.array(z.string().nullable()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(MicrosoftGraphDirectoryObjectSchema).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphValidateProperties: t.procedure
    .input(
      z.object({
        displayName: z.string().nullable().exactOptional(),
        entityType: z.string().nullable().exactOptional(),
        mailNickname: z.string().nullable().exactOptional(),
        onBehalfOfUserId: z
          .uuid()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .nullable()
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationId: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'branding', 'certificateBasedAuthConfiguration', 'extensions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationId: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationId: t.procedure
    .input(z.object({ 'organization-id': z.string(), body: MicrosoftGraphOrganizationSchema }))
    .output(MicrosoftGraphOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBranding: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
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
  deleteOrganizationOrganizationIdBranding: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdBranding: t.procedure
    .input(
      z.object({ 'organization-id': z.string(), body: MicrosoftGraphOrganizationalBrandingSchema }),
    )
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingBackgroundImage: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingBackgroundImage: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingBannerLogo: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingBannerLogo: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizations: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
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
  postOrganizationOrganizationIdBrandingLocalizations: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizationsCount: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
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
  deleteOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
          'organizationalBrandingLocalization-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
          'organizationalBrandingLocalization-id': z.string(),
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
        z.object({
          'organization-id': z.string(),
          'organizationalBrandingLocalization-id': z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
          'organizationalBrandingLocalization-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
          'organizationalBrandingLocalization-id': z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
          'organizationalBrandingLocalization-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
          'organizationalBrandingLocalization-id': z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
          'organizationalBrandingLocalization-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingSquareLogo: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingSquareLogo: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfiguration: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'certificateAuthorities', 'certificateAuthorities desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'certificateAuthorities']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfigurationCount: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId:
    t.procedure
      .input(
        z.object({
          'organization-id': z.string(),
          'certificateBasedAuthConfiguration-id': z.string(),
          $select: z
            .array(z.enum(['id', 'certificateAuthorities']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdExtensions: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExtensionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdExtensions: t.procedure
    .input(z.object({ 'organization-id': z.string(), body: MicrosoftGraphExtensionSchema }))
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdExtensionsCount: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        'extension-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(z.object({ 'organization-id': z.string(), 'extension-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        'extension-id': z.string(),
        body: MicrosoftGraphExtensionSchema,
      }),
    )
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      z.object({ 'organization-id': z.string(), groupIds: z.array(z.string()).exactOptional() }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(z.object({ 'organization-id': z.string(), ids: z.array(z.string()).exactOptional() }))
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      z.object({
        'organization-id': z.string(),
        securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphRestore: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .output(z.union([MicrosoftGraphDirectoryObjectSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphSetMobileDeviceManagementAuthority: t.procedure
    .input(z.object({ 'organization-id': z.string() }))
    .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
