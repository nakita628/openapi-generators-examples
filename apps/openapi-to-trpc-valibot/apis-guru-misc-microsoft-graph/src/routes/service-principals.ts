import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsMicrosoftGraphDelta: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphServicePrincipalSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postServicePrincipalsMicrosoftGraphGetByIds: t.procedure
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
  postServicePrincipalsMicrosoftGraphValidateProperties: t.procedure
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
  getServicePrincipalsServicePrincipalId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalId: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalId: t.procedure
    .input(
      v.object({ 'servicePrincipal-id': v.string(), body: MicrosoftGraphServicePrincipalSchema }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedTo: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdAppRoleAssignedTo: t.procedure
    .input(
      v.object({ 'servicePrincipal-id': v.string(), body: MicrosoftGraphAppRoleAssignmentSchema }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedToCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'appRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string(), 'appRoleAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'appRoleAssignment-id': v.string(),
        body: MicrosoftGraphAppRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignments: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdAppRoleAssignments: t.procedure
    .input(
      v.object({ 'servicePrincipal-id': v.string(), body: MicrosoftGraphAppRoleAssignmentSchema }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignmentsCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'appRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string(), 'appRoleAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'appRoleAssignment-id': v.string(),
        body: MicrosoftGraphAppRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPolicies: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdClaimsMappingPoliciesClaimsMappingPolicyIdRef:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'claimsMappingPolicy-id': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdCreatedObjects: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipal: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipalCount:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
                'classification',
                'classification desc',
                'permissionId',
                'permissionId desc',
                'permissionName',
                'permissionName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'classification', 'permissionId', 'permissionName'])),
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
    .output(MicrosoftGraphDelegatedPermissionClassificationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        body: MicrosoftGraphDelegatedPermissionClassificationSchema,
      }),
    )
    .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'delegatedPermissionClassification-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'classification', 'permissionId', 'permissionName'])),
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
      .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'delegatedPermissionClassification-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'delegatedPermissionClassification-id': v.string(),
          body: MicrosoftGraphDelegatedPermissionClassificationSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdEndpoints: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'capability',
                'providerId',
                'providerName',
                'providerResourceId',
                'uri',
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
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdEndpoints: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string(), body: MicrosoftGraphEndpointSchema }))
    .output(MicrosoftGraphEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdEndpointsCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'endpoint-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'capability',
                'providerId',
                'providerName',
                'providerResourceId',
                'uri',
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
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string(), 'endpoint-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'endpoint-id': v.string(),
        body: MicrosoftGraphEndpointSchema,
      }),
    )
    .output(MicrosoftGraphEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentials: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'audiences', 'description', 'issuer', 'name', 'subject'])),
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
    .output(MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdFederatedIdentityCredentials: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        body: MicrosoftGraphFederatedIdentityCredentialSchema,
      }),
    )
    .output(MicrosoftGraphFederatedIdentityCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'federatedIdentityCredential-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'audiences', 'description', 'issuer', 'name', 'subject'])),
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
      .output(MicrosoftGraphFederatedIdentityCredentialSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'federatedIdentityCredential-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'federatedIdentityCredential-id': v.string(),
          body: MicrosoftGraphFederatedIdentityCredentialSchema,
        }),
      )
      .output(MicrosoftGraphFederatedIdentityCredentialSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPolicies: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyIdRef:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'homeRealmDiscoveryPolicy-id': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOf: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUser: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphOrgContactSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddKey: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        keyCredential: v.optional(MicrosoftGraphKeyCredentialSchema),
        passwordCredential: v.optional(
          v.union([MicrosoftGraphPasswordCredentialSchema, v.nullable(v.object({}))]),
        ),
        proof: v.optional(v.string()),
      }),
    )
    .output(MicrosoftGraphKeyCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddPassword: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        passwordCredential: v.optional(
          v.union([MicrosoftGraphPasswordCredentialSchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .output(MicrosoftGraphPasswordCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddTokenSigningCertificate: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        displayName: v.optional(v.nullable(v.string())),
        endDateTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSelfSignedCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      v.object({ 'servicePrincipal-id': v.string(), groupIds: v.optional(v.array(v.string())) }),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string(), ids: v.optional(v.array(v.string())) }))
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRemoveKey: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        keyId: v.optional(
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
        proof: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRemovePassword: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        keyId: v.optional(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRestore: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string() }))
    .output(v.union([MicrosoftGraphDirectoryObjectSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrants: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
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
    .output(MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'oAuth2PermissionGrant-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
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
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjects: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignmentCount:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplication: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplicationCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpoint: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpointCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroup: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroupCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipal: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphAppRoleAssignment:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphAppRoleAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphEndpoint:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphEndpointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphGroup:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwners: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersRef: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdOwnersRef: t.procedure
    .input(v.object({ 'servicePrincipal-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUser: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUserCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdRef: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphAppRoleAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenIssuancePolicies: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'tokenIssuancePolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenLifetimePolicies: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'tokenLifetimePolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOf: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplicationCount:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUser: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectId: t.procedure
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDeviceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphOrgContactSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser:
    t.procedure
      .input(
        v.object({
          'servicePrincipal-id': v.string(),
          'directoryObject-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphUserSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
