import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema,
  MicrosoftGraphDelegatedPermissionClassificationCollectionResponseSchema,
  MicrosoftGraphDelegatedPermissionClassificationSchema,
  MicrosoftGraphDeviceCollectionResponseSchema,
  MicrosoftGraphDeviceSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema,
  MicrosoftGraphFederatedIdentityCredentialSchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema,
  MicrosoftGraphKeyCredentialSchema,
  MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantSchema,
  MicrosoftGraphOrgContactCollectionResponseSchema,
  MicrosoftGraphOrgContactSchema,
  MicrosoftGraphPasswordCredentialSchema,
  MicrosoftGraphSelfSignedCertificateSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema,
  MicrosoftGraphTokenIssuancePolicySchema,
  MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema,
  MicrosoftGraphTokenLifetimePolicySchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const servicePrincipalsRouter = t.router({
  getServicePrincipals: t.procedure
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
              'accountEnabled',
              'accountEnabled desc',
              'addIns',
              'addIns desc',
              'alternativeNames',
              'alternativeNames desc',
              'appDescription',
              'appDescription desc',
              'appDisplayName',
              'appDisplayName desc',
              'appId',
              'appId desc',
              'applicationTemplateId',
              'applicationTemplateId desc',
              'appOwnerOrganizationId',
              'appOwnerOrganizationId desc',
              'appRoleAssignmentRequired',
              'appRoleAssignmentRequired desc',
              'appRoles',
              'appRoles desc',
              'description',
              'description desc',
              'disabledByMicrosoftStatus',
              'disabledByMicrosoftStatus desc',
              'displayName',
              'displayName desc',
              'homepage',
              'homepage desc',
              'info',
              'info desc',
              'keyCredentials',
              'keyCredentials desc',
              'loginUrl',
              'loginUrl desc',
              'logoutUrl',
              'logoutUrl desc',
              'notes',
              'notes desc',
              'notificationEmailAddresses',
              'notificationEmailAddresses desc',
              'oauth2PermissionScopes',
              'oauth2PermissionScopes desc',
              'passwordCredentials',
              'passwordCredentials desc',
              'preferredSingleSignOnMode',
              'preferredSingleSignOnMode desc',
              'preferredTokenSigningKeyThumbprint',
              'preferredTokenSigningKeyThumbprint desc',
              'replyUrls',
              'replyUrls desc',
              'resourceSpecificApplicationPermissions',
              'resourceSpecificApplicationPermissions desc',
              'samlSingleSignOnSettings',
              'samlSingleSignOnSettings desc',
              'servicePrincipalNames',
              'servicePrincipalNames desc',
              'servicePrincipalType',
              'servicePrincipalType desc',
              'signInAudience',
              'signInAudience desc',
              'tags',
              'tags desc',
              'tokenEncryptionKeyId',
              'tokenEncryptionKeyId desc',
              'verifiedPublisher',
              'verifiedPublisher desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'accountEnabled',
              'addIns',
              'alternativeNames',
              'appDescription',
              'appDisplayName',
              'appId',
              'applicationTemplateId',
              'appOwnerOrganizationId',
              'appRoleAssignmentRequired',
              'appRoles',
              'description',
              'disabledByMicrosoftStatus',
              'displayName',
              'homepage',
              'info',
              'keyCredentials',
              'loginUrl',
              'logoutUrl',
              'notes',
              'notificationEmailAddresses',
              'oauth2PermissionScopes',
              'passwordCredentials',
              'preferredSingleSignOnMode',
              'preferredTokenSigningKeyThumbprint',
              'replyUrls',
              'resourceSpecificApplicationPermissions',
              'samlSingleSignOnSettings',
              'servicePrincipalNames',
              'servicePrincipalType',
              'signInAudience',
              'tags',
              'tokenEncryptionKeyId',
              'verifiedPublisher',
              'appRoleAssignedTo',
              'appRoleAssignments',
              'claimsMappingPolicies',
              'createdObjects',
              'delegatedPermissionClassifications',
              'endpoints',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedObjects',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
              'transitiveMemberOf',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appRoleAssignedTo',
              'appRoleAssignments',
              'claimsMappingPolicies',
              'createdObjects',
              'delegatedPermissionClassifications',
              'endpoints',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedObjects',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
              'transitiveMemberOf',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipals: t.procedure
    .input(MicrosoftGraphServicePrincipalSchema)
    .output(MicrosoftGraphServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsMicrosoftGraphDelta: t.procedure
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
              'accountEnabled',
              'addIns',
              'alternativeNames',
              'appDescription',
              'appDisplayName',
              'appId',
              'applicationTemplateId',
              'appOwnerOrganizationId',
              'appRoleAssignmentRequired',
              'appRoles',
              'description',
              'disabledByMicrosoftStatus',
              'displayName',
              'homepage',
              'info',
              'keyCredentials',
              'loginUrl',
              'logoutUrl',
              'notes',
              'notificationEmailAddresses',
              'oauth2PermissionScopes',
              'passwordCredentials',
              'preferredSingleSignOnMode',
              'preferredTokenSigningKeyThumbprint',
              'replyUrls',
              'resourceSpecificApplicationPermissions',
              'samlSingleSignOnSettings',
              'servicePrincipalNames',
              'servicePrincipalType',
              'signInAudience',
              'tags',
              'tokenEncryptionKeyId',
              'verifiedPublisher',
              'appRoleAssignedTo',
              'appRoleAssignments',
              'claimsMappingPolicies',
              'createdObjects',
              'delegatedPermissionClassifications',
              'endpoints',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedObjects',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
              'transitiveMemberOf',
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
              'accountEnabled',
              'accountEnabled desc',
              'addIns',
              'addIns desc',
              'alternativeNames',
              'alternativeNames desc',
              'appDescription',
              'appDescription desc',
              'appDisplayName',
              'appDisplayName desc',
              'appId',
              'appId desc',
              'applicationTemplateId',
              'applicationTemplateId desc',
              'appOwnerOrganizationId',
              'appOwnerOrganizationId desc',
              'appRoleAssignmentRequired',
              'appRoleAssignmentRequired desc',
              'appRoles',
              'appRoles desc',
              'description',
              'description desc',
              'disabledByMicrosoftStatus',
              'disabledByMicrosoftStatus desc',
              'displayName',
              'displayName desc',
              'homepage',
              'homepage desc',
              'info',
              'info desc',
              'keyCredentials',
              'keyCredentials desc',
              'loginUrl',
              'loginUrl desc',
              'logoutUrl',
              'logoutUrl desc',
              'notes',
              'notes desc',
              'notificationEmailAddresses',
              'notificationEmailAddresses desc',
              'oauth2PermissionScopes',
              'oauth2PermissionScopes desc',
              'passwordCredentials',
              'passwordCredentials desc',
              'preferredSingleSignOnMode',
              'preferredSingleSignOnMode desc',
              'preferredTokenSigningKeyThumbprint',
              'preferredTokenSigningKeyThumbprint desc',
              'replyUrls',
              'replyUrls desc',
              'resourceSpecificApplicationPermissions',
              'resourceSpecificApplicationPermissions desc',
              'samlSingleSignOnSettings',
              'samlSingleSignOnSettings desc',
              'servicePrincipalNames',
              'servicePrincipalNames desc',
              'servicePrincipalType',
              'servicePrincipalType desc',
              'signInAudience',
              'signInAudience desc',
              'tags',
              'tags desc',
              'tokenEncryptionKeyId',
              'tokenEncryptionKeyId desc',
              'verifiedPublisher',
              'verifiedPublisher desc',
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
            .array(z.union([MicrosoftGraphServicePrincipalSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postServicePrincipalsMicrosoftGraphGetByIds: t.procedure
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
  postServicePrincipalsMicrosoftGraphValidateProperties: t.procedure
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
  getServicePrincipalsServicePrincipalId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'accountEnabled',
              'addIns',
              'alternativeNames',
              'appDescription',
              'appDisplayName',
              'appId',
              'applicationTemplateId',
              'appOwnerOrganizationId',
              'appRoleAssignmentRequired',
              'appRoles',
              'description',
              'disabledByMicrosoftStatus',
              'displayName',
              'homepage',
              'info',
              'keyCredentials',
              'loginUrl',
              'logoutUrl',
              'notes',
              'notificationEmailAddresses',
              'oauth2PermissionScopes',
              'passwordCredentials',
              'preferredSingleSignOnMode',
              'preferredTokenSigningKeyThumbprint',
              'replyUrls',
              'resourceSpecificApplicationPermissions',
              'samlSingleSignOnSettings',
              'servicePrincipalNames',
              'servicePrincipalType',
              'signInAudience',
              'tags',
              'tokenEncryptionKeyId',
              'verifiedPublisher',
              'appRoleAssignedTo',
              'appRoleAssignments',
              'claimsMappingPolicies',
              'createdObjects',
              'delegatedPermissionClassifications',
              'endpoints',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedObjects',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
              'transitiveMemberOf',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appRoleAssignedTo',
              'appRoleAssignments',
              'claimsMappingPolicies',
              'createdObjects',
              'delegatedPermissionClassifications',
              'endpoints',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedObjects',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
              'transitiveMemberOf',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalId: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalId: t.procedure
    .input(
      z.object({ 'servicePrincipal-id': z.string(), body: MicrosoftGraphServicePrincipalSchema }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedTo: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
              'appRoleId',
              'appRoleId desc',
              'createdDateTime',
              'createdDateTime desc',
              'principalDisplayName',
              'principalDisplayName desc',
              'principalId',
              'principalId desc',
              'principalType',
              'principalType desc',
              'resourceDisplayName',
              'resourceDisplayName desc',
              'resourceId',
              'resourceId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'appRoleId',
              'createdDateTime',
              'principalDisplayName',
              'principalId',
              'principalType',
              'resourceDisplayName',
              'resourceId',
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdAppRoleAssignedTo: t.procedure
    .input(
      z.object({ 'servicePrincipal-id': z.string(), body: MicrosoftGraphAppRoleAssignmentSchema }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedToCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'appRoleAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'appRoleId',
              'createdDateTime',
              'principalDisplayName',
              'principalId',
              'principalType',
              'resourceDisplayName',
              'resourceId',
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
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string(), 'appRoleAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'appRoleAssignment-id': z.string(),
        body: MicrosoftGraphAppRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignments: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
              'appRoleId',
              'appRoleId desc',
              'createdDateTime',
              'createdDateTime desc',
              'principalDisplayName',
              'principalDisplayName desc',
              'principalId',
              'principalId desc',
              'principalType',
              'principalType desc',
              'resourceDisplayName',
              'resourceDisplayName desc',
              'resourceId',
              'resourceId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'appRoleId',
              'createdDateTime',
              'principalDisplayName',
              'principalId',
              'principalType',
              'resourceDisplayName',
              'resourceId',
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdAppRoleAssignments: t.procedure
    .input(
      z.object({ 'servicePrincipal-id': z.string(), body: MicrosoftGraphAppRoleAssignmentSchema }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignmentsCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'appRoleAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'appRoleId',
              'createdDateTime',
              'principalDisplayName',
              'principalId',
              'principalType',
              'resourceDisplayName',
              'resourceId',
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
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string(), 'appRoleAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'appRoleAssignment-id': z.string(),
        body: MicrosoftGraphAppRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPolicies: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdClaimsMappingPoliciesClaimsMappingPolicyIdRef:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          'claimsMappingPolicy-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdCreatedObjects: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdCreatedObjectsCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipalCount:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
              'classification',
              'classification desc',
              'permissionId',
              'permissionId desc',
              'permissionName',
              'permissionName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'classification', 'permissionId', 'permissionName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDelegatedPermissionClassificationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        body: MicrosoftGraphDelegatedPermissionClassificationSchema,
      }),
    )
    .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          'delegatedPermissionClassification-id': z.string(),
          $select: z
            .array(z.enum(['id', 'classification', 'permissionId', 'permissionName']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          'delegatedPermissionClassification-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          'delegatedPermissionClassification-id': z.string(),
          body: MicrosoftGraphDelegatedPermissionClassificationSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdEndpoints: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
              'capability',
              'capability desc',
              'providerId',
              'providerId desc',
              'providerName',
              'providerName desc',
              'providerResourceId',
              'providerResourceId desc',
              'uri',
              'uri desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'capability',
              'providerId',
              'providerName',
              'providerResourceId',
              'uri',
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
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdEndpoints: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string(), body: MicrosoftGraphEndpointSchema }))
    .output(MicrosoftGraphEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdEndpointsCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'endpoint-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'capability',
              'providerId',
              'providerName',
              'providerResourceId',
              'uri',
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
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string(), 'endpoint-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'endpoint-id': z.string(),
        body: MicrosoftGraphEndpointSchema,
      }),
    )
    .output(MicrosoftGraphEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentials: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdFederatedIdentityCredentials: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        body: MicrosoftGraphFederatedIdentityCredentialSchema,
      }),
    )
    .output(MicrosoftGraphFederatedIdentityCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  deleteServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          'federatedIdentityCredential-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          'federatedIdentityCredential-id': z.string(),
          body: MicrosoftGraphFederatedIdentityCredentialSchema,
        }),
      )
      .output(MicrosoftGraphFederatedIdentityCredentialSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPolicies: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyIdRef:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          'homeRealmDiscoveryPolicy-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOf: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdMemberOfCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
      .output(MicrosoftGraphOrgContactSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddKey: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddPassword: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        passwordCredential: z
          .union([MicrosoftGraphPasswordCredentialSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPasswordCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddTokenSigningCertificate: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        displayName: z.string().nullable().exactOptional(),
        endDateTime: z.iso
          .datetime({ offset: true })
          .regex(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          )
          .nullable()
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSelfSignedCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        groupIds: z.array(z.string()).exactOptional(),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      z.object({ 'servicePrincipal-id': z.string(), ids: z.array(z.string()).exactOptional() }),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRemoveKey: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRemovePassword: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        keyId: z
          .uuid()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRestore: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string() }))
    .output(z.union([MicrosoftGraphDirectoryObjectSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrants: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
              'clientId',
              'clientId desc',
              'consentType',
              'consentType desc',
              'principalId',
              'principalId desc',
              'resourceId',
              'resourceId desc',
              'scope',
              'scope desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'oAuth2PermissionGrant-id': z.string(),
        $select: z
          .array(z.enum(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjects: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignmentCount:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplicationCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpointCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroupCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphAppRoleAssignment:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphEndpoint:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphGroup:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwners: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnersCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersRef: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  postServicePrincipalsServicePrincipalIdOwnersRef: t.procedure
    .input(z.object({ 'servicePrincipal-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdRef: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'directoryObject-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdTokenIssuancePolicies: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'tokenIssuancePolicy-id': z.string(),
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
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenLifetimePolicies: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        'tokenLifetimePolicy-id': z.string(),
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
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOf: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplicationCount:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectId: t.procedure
    .input(
      z.object({
        'servicePrincipal-id': z.string(),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
      .output(MicrosoftGraphDeviceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
      .output(MicrosoftGraphOrgContactSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser:
    t.procedure
      .input(
        z.object({
          'servicePrincipal-id': z.string(),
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
})
