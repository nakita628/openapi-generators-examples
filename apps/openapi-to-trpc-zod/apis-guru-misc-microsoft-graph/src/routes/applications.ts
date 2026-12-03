import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionPropertyCollectionResponseSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema,
  MicrosoftGraphFederatedIdentityCredentialSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicySchema,
  MicrosoftGraphKeyCredentialSchema,
  MicrosoftGraphPasswordCredentialSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema,
  MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplications: t.procedure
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
              'addIns',
              'addIns desc',
              'api',
              'api desc',
              'appId',
              'appId desc',
              'applicationTemplateId',
              'applicationTemplateId desc',
              'appRoles',
              'appRoles desc',
              'certification',
              'certification desc',
              'createdDateTime',
              'createdDateTime desc',
              'defaultRedirectUri',
              'defaultRedirectUri desc',
              'description',
              'description desc',
              'disabledByMicrosoftStatus',
              'disabledByMicrosoftStatus desc',
              'displayName',
              'displayName desc',
              'groupMembershipClaims',
              'groupMembershipClaims desc',
              'identifierUris',
              'identifierUris desc',
              'info',
              'info desc',
              'isDeviceOnlyAuthSupported',
              'isDeviceOnlyAuthSupported desc',
              'isFallbackPublicClient',
              'isFallbackPublicClient desc',
              'keyCredentials',
              'keyCredentials desc',
              'logo',
              'logo desc',
              'notes',
              'notes desc',
              'oauth2RequirePostResponse',
              'oauth2RequirePostResponse desc',
              'optionalClaims',
              'optionalClaims desc',
              'parentalControlSettings',
              'parentalControlSettings desc',
              'passwordCredentials',
              'passwordCredentials desc',
              'publicClient',
              'publicClient desc',
              'publisherDomain',
              'publisherDomain desc',
              'requestSignatureVerification',
              'requestSignatureVerification desc',
              'requiredResourceAccess',
              'requiredResourceAccess desc',
              'samlMetadataUrl',
              'samlMetadataUrl desc',
              'serviceManagementReference',
              'serviceManagementReference desc',
              'signInAudience',
              'signInAudience desc',
              'spa',
              'spa desc',
              'tags',
              'tags desc',
              'tokenEncryptionKeyId',
              'tokenEncryptionKeyId desc',
              'verifiedPublisher',
              'verifiedPublisher desc',
              'web',
              'web desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'addIns',
              'api',
              'appId',
              'applicationTemplateId',
              'appRoles',
              'certification',
              'createdDateTime',
              'defaultRedirectUri',
              'description',
              'disabledByMicrosoftStatus',
              'displayName',
              'groupMembershipClaims',
              'identifierUris',
              'info',
              'isDeviceOnlyAuthSupported',
              'isFallbackPublicClient',
              'keyCredentials',
              'logo',
              'notes',
              'oauth2RequirePostResponse',
              'optionalClaims',
              'parentalControlSettings',
              'passwordCredentials',
              'publicClient',
              'publisherDomain',
              'requestSignatureVerification',
              'requiredResourceAccess',
              'samlMetadataUrl',
              'serviceManagementReference',
              'signInAudience',
              'spa',
              'tags',
              'tokenEncryptionKeyId',
              'verifiedPublisher',
              'web',
              'createdOnBehalfOf',
              'extensionProperties',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdOnBehalfOf',
              'extensionProperties',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(MicrosoftGraphApplicationSchema)
    .output(MicrosoftGraphApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'addIns',
              'api',
              'appId',
              'applicationTemplateId',
              'appRoles',
              'certification',
              'createdDateTime',
              'defaultRedirectUri',
              'description',
              'disabledByMicrosoftStatus',
              'displayName',
              'groupMembershipClaims',
              'identifierUris',
              'info',
              'isDeviceOnlyAuthSupported',
              'isFallbackPublicClient',
              'keyCredentials',
              'logo',
              'notes',
              'oauth2RequirePostResponse',
              'optionalClaims',
              'parentalControlSettings',
              'passwordCredentials',
              'publicClient',
              'publisherDomain',
              'requestSignatureVerification',
              'requiredResourceAccess',
              'samlMetadataUrl',
              'serviceManagementReference',
              'signInAudience',
              'spa',
              'tags',
              'tokenEncryptionKeyId',
              'verifiedPublisher',
              'web',
              'createdOnBehalfOf',
              'extensionProperties',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'addIns',
              'addIns desc',
              'api',
              'api desc',
              'appId',
              'appId desc',
              'applicationTemplateId',
              'applicationTemplateId desc',
              'appRoles',
              'appRoles desc',
              'certification',
              'certification desc',
              'createdDateTime',
              'createdDateTime desc',
              'defaultRedirectUri',
              'defaultRedirectUri desc',
              'description',
              'description desc',
              'disabledByMicrosoftStatus',
              'disabledByMicrosoftStatus desc',
              'displayName',
              'displayName desc',
              'groupMembershipClaims',
              'groupMembershipClaims desc',
              'identifierUris',
              'identifierUris desc',
              'info',
              'info desc',
              'isDeviceOnlyAuthSupported',
              'isDeviceOnlyAuthSupported desc',
              'isFallbackPublicClient',
              'isFallbackPublicClient desc',
              'keyCredentials',
              'keyCredentials desc',
              'logo',
              'logo desc',
              'notes',
              'notes desc',
              'oauth2RequirePostResponse',
              'oauth2RequirePostResponse desc',
              'optionalClaims',
              'optionalClaims desc',
              'parentalControlSettings',
              'parentalControlSettings desc',
              'passwordCredentials',
              'passwordCredentials desc',
              'publicClient',
              'publicClient desc',
              'publisherDomain',
              'publisherDomain desc',
              'requestSignatureVerification',
              'requestSignatureVerification desc',
              'requiredResourceAccess',
              'requiredResourceAccess desc',
              'samlMetadataUrl',
              'samlMetadataUrl desc',
              'serviceManagementReference',
              'serviceManagementReference desc',
              'signInAudience',
              'signInAudience desc',
              'spa',
              'spa desc',
              'tags',
              'tags desc',
              'tokenEncryptionKeyId',
              'tokenEncryptionKeyId desc',
              'verifiedPublisher',
              'verifiedPublisher desc',
              'web',
              'web desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphApplicationSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postApplicationsMicrosoftGraphGetByIds: t.procedure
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
  postApplicationsMicrosoftGraphValidateProperties: t.procedure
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
  getApplicationsApplicationId: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'addIns',
              'api',
              'appId',
              'applicationTemplateId',
              'appRoles',
              'certification',
              'createdDateTime',
              'defaultRedirectUri',
              'description',
              'disabledByMicrosoftStatus',
              'displayName',
              'groupMembershipClaims',
              'identifierUris',
              'info',
              'isDeviceOnlyAuthSupported',
              'isFallbackPublicClient',
              'keyCredentials',
              'logo',
              'notes',
              'oauth2RequirePostResponse',
              'optionalClaims',
              'parentalControlSettings',
              'passwordCredentials',
              'publicClient',
              'publisherDomain',
              'requestSignatureVerification',
              'requiredResourceAccess',
              'samlMetadataUrl',
              'serviceManagementReference',
              'signInAudience',
              'spa',
              'tags',
              'tokenEncryptionKeyId',
              'verifiedPublisher',
              'web',
              'createdOnBehalfOf',
              'extensionProperties',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdOnBehalfOf',
              'extensionProperties',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(z.object({ 'application-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
    .input(z.object({ 'application-id': z.string(), body: MicrosoftGraphApplicationSchema }))
    .output(MicrosoftGraphApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdCreatedOnBehalfOf: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdExtensionProperties: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
              'appDisplayName',
              'appDisplayName desc',
              'dataType',
              'dataType desc',
              'isSyncedFromOnPremises',
              'isSyncedFromOnPremises desc',
              'name',
              'name desc',
              'targetObjects',
              'targetObjects desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'appDisplayName',
              'dataType',
              'isSyncedFromOnPremises',
              'name',
              'targetObjects',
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
    .output(MicrosoftGraphExtensionPropertyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdExtensionProperties: t.procedure
    .input(z.object({ 'application-id': z.string(), body: MicrosoftGraphExtensionPropertySchema }))
    .output(MicrosoftGraphExtensionPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdExtensionPropertiesCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'extensionProperty-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'appDisplayName',
              'dataType',
              'isSyncedFromOnPremises',
              'name',
              'targetObjects',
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
    .output(MicrosoftGraphExtensionPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(z.object({ 'application-id': z.string(), 'extensionProperty-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'extensionProperty-id': z.string(),
        body: MicrosoftGraphExtensionPropertySchema,
      }),
    )
    .output(MicrosoftGraphExtensionPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentials: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
              'audiences',
              'audiences desc',
              'description',
              'description desc',
              'issuer',
              'issuer desc',
              'name',
              'name desc',
              'subject',
              'subject desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'audiences', 'description', 'issuer', 'name', 'subject']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdFederatedIdentityCredentials: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        body: MicrosoftGraphFederatedIdentityCredentialSchema,
      }),
    )
    .output(MicrosoftGraphFederatedIdentityCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentialsCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'federatedIdentityCredential-id': z.string(),
        $select: z
          .array(z.enum(['id', 'audiences', 'description', 'issuer', 'name', 'subject']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphFederatedIdentityCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        z.object({ 'application-id': z.string(), 'federatedIdentityCredential-id': z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        z.object({
          'application-id': z.string(),
          'federatedIdentityCredential-id': z.string(),
          body: MicrosoftGraphFederatedIdentityCredentialSchema,
        }),
      )
      .output(MicrosoftGraphFederatedIdentityCredentialSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationIdHomeRealmDiscoveryPolicies: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'definition',
              'definition desc',
              'isOrganizationDefault',
              'isOrganizationDefault desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'definition',
              'isOrganizationDefault',
              'appliesTo',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appliesTo']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'homeRealmDiscoveryPolicy-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'definition',
              'isOrganizationDefault',
              'appliesTo',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appliesTo']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdLogo: t.procedure
    .input(z.object({ 'application-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsApplicationIdLogo: t.procedure
    .input(z.object({ 'application-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphAddKey: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        keyCredential: MicrosoftGraphKeyCredentialSchema.exactOptional(),
        passwordCredential: z
          .union([MicrosoftGraphPasswordCredentialSchema, z.object({}).nullable()])
          .exactOptional(),
        proof: z.string().exactOptional(),
      }),
    )
    .output(MicrosoftGraphKeyCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphAddPassword: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        passwordCredential: z
          .union([MicrosoftGraphPasswordCredentialSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPasswordCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      z.object({ 'application-id': z.string(), groupIds: z.array(z.string()).exactOptional() }),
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
  postApplicationsApplicationIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(z.object({ 'application-id': z.string(), ids: z.array(z.string()).exactOptional() }))
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
  postApplicationsApplicationIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
  postApplicationsApplicationIdMicrosoftGraphRemoveKey: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        keyId: z
          .uuid()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .exactOptional(),
        proof: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphRemovePassword: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        keyId: z
          .uuid()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphRestore: t.procedure
    .input(z.object({ 'application-id': z.string() }))
    .output(z.union([MicrosoftGraphDirectoryObjectSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphSetVerifiedPublisher: t.procedure
    .input(
      z.object({ 'application-id': z.string(), verifiedPublisherId: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphUnsetVerifiedPublisher: t.procedure
    .input(z.object({ 'application-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwners: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersRef: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdOwnersRef: t.procedure
    .input(z.object({ 'application-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdOwnersDirectoryObjectIdRef: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'directoryObject-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'directoryObject-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'directoryObject-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'directoryObject-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'directoryObject-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenIssuancePolicies: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'definition',
              'definition desc',
              'isOrganizationDefault',
              'isOrganizationDefault desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'definition',
              'isOrganizationDefault',
              'appliesTo',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appliesTo']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenIssuancePoliciesCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenIssuancePoliciesRef: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'definition',
              'definition desc',
              'isOrganizationDefault',
              'isOrganizationDefault desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdTokenIssuancePoliciesRef: t.procedure
    .input(z.object({ 'application-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdTokenIssuancePoliciesTokenIssuancePolicyIdRef: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'tokenIssuancePolicy-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenLifetimePolicies: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'definition',
              'definition desc',
              'isOrganizationDefault',
              'isOrganizationDefault desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'definition',
              'isOrganizationDefault',
              'appliesTo',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appliesTo']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenLifetimePoliciesCount: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenLifetimePoliciesRef: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'definition',
              'definition desc',
              'isOrganizationDefault',
              'isOrganizationDefault desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdTokenLifetimePoliciesRef: t.procedure
    .input(z.object({ 'application-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdTokenLifetimePoliciesTokenLifetimePolicyIdRef: t.procedure
    .input(
      z.object({
        'application-id': z.string(),
        'tokenLifetimePolicy-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
