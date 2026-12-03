import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphActivityBasedTimeoutPolicyCollectionResponseSchema,
  MicrosoftGraphActivityBasedTimeoutPolicySchema,
  MicrosoftGraphAdminConsentRequestPolicySchema,
  MicrosoftGraphAuthenticationFlowsPolicySchema,
  MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema,
  MicrosoftGraphAuthenticationMethodConfigurationSchema,
  MicrosoftGraphAuthenticationMethodsPolicySchema,
  MicrosoftGraphAuthorizationPolicySchema,
  MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema,
  MicrosoftGraphClaimsMappingPolicySchema,
  MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema,
  MicrosoftGraphConditionalAccessPolicySchema,
  MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
  MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema,
  MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerCollectionResponseSchema,
  MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema,
  MicrosoftGraphCrossTenantAccessPolicyInboundTrustSchema,
  MicrosoftGraphCrossTenantAccessPolicySchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphFeatureRolloutPolicyCollectionResponseSchema,
  MicrosoftGraphFeatureRolloutPolicySchema,
  MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicySchema,
  MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema,
  MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema,
  MicrosoftGraphPermissionGrantConditionSetSchema,
  MicrosoftGraphPermissionGrantPolicyCollectionResponseSchema,
  MicrosoftGraphPermissionGrantPolicySchema,
  MicrosoftGraphPolicyRootSchema,
  MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema,
  MicrosoftGraphTokenIssuancePolicySchema,
  MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema,
  MicrosoftGraphTokenLifetimePolicySchema,
  MicrosoftGraphUnifiedRoleManagementPolicyAssignmentCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema,
  MicrosoftGraphUnifiedRoleManagementPolicyCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
  MicrosoftGraphUnifiedRoleManagementPolicySchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'authenticationMethodsPolicy',
                'authenticationFlowsPolicy',
                'activityBasedTimeoutPolicies',
                'authorizationPolicy',
                'claimsMappingPolicies',
                'crossTenantAccessPolicy',
                'homeRealmDiscoveryPolicies',
                'permissionGrantPolicies',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
                'featureRolloutPolicies',
                'adminConsentRequestPolicy',
                'conditionalAccessPolicies',
                'identitySecurityDefaultsEnforcementPolicy',
                'roleManagementPolicies',
                'roleManagementPolicyAssignments',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'authenticationMethodsPolicy',
                'authenticationFlowsPolicy',
                'activityBasedTimeoutPolicies',
                'authorizationPolicy',
                'claimsMappingPolicies',
                'crossTenantAccessPolicy',
                'homeRealmDiscoveryPolicies',
                'permissionGrantPolicies',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
                'featureRolloutPolicies',
                'adminConsentRequestPolicy',
                'conditionalAccessPolicies',
                'identitySecurityDefaultsEnforcementPolicy',
                'roleManagementPolicies',
                'roleManagementPolicyAssignments',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPolicyRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPolicies: t.procedure
    .input(MicrosoftGraphPolicyRootSchema)
    .output(MicrosoftGraphPolicyRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPolicies: t.procedure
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphActivityBasedTimeoutPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesActivityBasedTimeoutPolicies: t.procedure
    .input(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .output(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      v.object({
        'activityBasedTimeoutPolicy-id': v.string(),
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
    .output(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(v.object({ 'activityBasedTimeoutPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      v.object({
        'activityBasedTimeoutPolicy-id': v.string(),
        body: MicrosoftGraphActivityBasedTimeoutPolicySchema,
      }),
    )
    .output(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAdminConsentRequestPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'isEnabled',
                'notifyReviewers',
                'remindersEnabled',
                'requestDurationInDays',
                'reviewers',
                'version',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAdminConsentRequestPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAdminConsentRequestPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAdminConsentRequestPolicy: t.procedure
    .input(MicrosoftGraphAdminConsentRequestPolicySchema)
    .output(MicrosoftGraphAdminConsentRequestPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationFlowsPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'description', 'displayName', 'selfServiceSignUp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAuthenticationFlowsPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthenticationFlowsPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthenticationFlowsPolicy: t.procedure
    .input(MicrosoftGraphAuthenticationFlowsPolicySchema)
    .output(MicrosoftGraphAuthenticationFlowsPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'policyVersion',
                'reconfirmationInDays',
                'registrationEnforcement',
                'authenticationMethodConfigurations',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'authenticationMethodConfigurations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthenticationMethodsPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthenticationMethodsPolicy: t.procedure
    .input(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .output(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(v.picklist(['id', 'id desc', 'state', 'state desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'state'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        v.object({
          'authenticationMethodConfiguration-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'state'])),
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
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(v.object({ 'authenticationMethodConfiguration-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        v.object({
          'authenticationMethodConfiguration-id': v.string(),
          body: MicrosoftGraphAuthenticationMethodConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesAuthorizationPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'allowedToSignUpEmailBasedSubscriptions',
                'allowedToUseSSPR',
                'allowEmailVerifiedUsersToJoinOrganization',
                'allowInvitesFrom',
                'blockMsolPowerShell',
                'defaultUserRolePermissions',
                'guestUserRoleId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAuthorizationPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthorizationPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthorizationPolicy: t.procedure
    .input(MicrosoftGraphAuthorizationPolicySchema)
    .output(MicrosoftGraphAuthorizationPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPolicies: t.procedure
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesClaimsMappingPolicies: t.procedure
    .input(MicrosoftGraphClaimsMappingPolicySchema)
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(
      v.object({
        'claimsMappingPolicy-id': v.string(),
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
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(v.object({ 'claimsMappingPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(
      v.object({
        'claimsMappingPolicy-id': v.string(),
        body: MicrosoftGraphClaimsMappingPolicySchema,
      }),
    )
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPolicies: t.procedure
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
                'conditions',
                'conditions desc',
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'grantControls',
                'grantControls desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'sessionControls',
                'sessionControls desc',
                'state',
                'state desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'conditions',
                'createdDateTime',
                'description',
                'displayName',
                'grantControls',
                'modifiedDateTime',
                'sessionControls',
                'state',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesConditionalAccessPolicies: t.procedure
    .input(MicrosoftGraphConditionalAccessPolicySchema)
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      v.object({
        'conditionalAccessPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'conditions',
                'createdDateTime',
                'description',
                'displayName',
                'grantControls',
                'modifiedDateTime',
                'sessionControls',
                'state',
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
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(v.object({ 'conditionalAccessPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      v.object({
        'conditionalAccessPolicy-id': v.string(),
        body: MicrosoftGraphConditionalAccessPolicySchema,
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'allowedCloudEndpoints',
                'default',
                'partners',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'default', 'partners'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphCrossTenantAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesCrossTenantAccessPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesCrossTenantAccessPolicy: t.procedure
    .input(MicrosoftGraphCrossTenantAccessPolicySchema)
    .output(MicrosoftGraphCrossTenantAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyDefault: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'b2bCollaborationInbound',
                'b2bCollaborationOutbound',
                'b2bDirectConnectInbound',
                'b2bDirectConnectOutbound',
                'inboundTrust',
                'isServiceDefault',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesCrossTenantAccessPolicyDefault: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesCrossTenantAccessPolicyDefault: t.procedure
    .input(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema)
    .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesCrossTenantAccessPolicyDefaultMicrosoftGraphResetToSystemDefault:
    t.procedure.mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartners: t.procedure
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
                'b2bCollaborationInbound',
                'b2bCollaborationInbound desc',
                'b2bCollaborationOutbound',
                'b2bCollaborationOutbound desc',
                'b2bDirectConnectInbound',
                'b2bDirectConnectInbound desc',
                'b2bDirectConnectOutbound',
                'b2bDirectConnectOutbound desc',
                'inboundTrust',
                'inboundTrust desc',
                'isServiceProvider',
                'isServiceProvider desc',
                'tenantId',
                'tenantId desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'b2bCollaborationInbound',
                'b2bCollaborationOutbound',
                'b2bDirectConnectInbound',
                'b2bDirectConnectOutbound',
                'inboundTrust',
                'isServiceProvider',
                'tenantId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesCrossTenantAccessPolicyPartners: t.procedure
    .input(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
    .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartnersCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        v.object({
          'crossTenantAccessPolicyConfigurationPartner-tenantId': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'b2bCollaborationInbound',
                  'b2bCollaborationOutbound',
                  'b2bDirectConnectInbound',
                  'b2bDirectConnectOutbound',
                  'inboundTrust',
                  'isServiceProvider',
                  'tenantId',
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
      .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(v.object({ 'crossTenantAccessPolicyConfigurationPartner-tenantId': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        v.object({
          'crossTenantAccessPolicyConfigurationPartner-tenantId': v.string(),
          '@odata.type': v.string(),
          b2bCollaborationInbound: v.optional(
            v.pipe(
              v.union([
                MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
                v.nullable(v.object({})),
              ]),
              v.description(
                'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure AD B2B collaboration.',
              ),
            ),
          ),
          b2bCollaborationOutbound: v.optional(
            v.pipe(
              v.union([
                MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
                v.nullable(v.object({})),
              ]),
              v.description(
                'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B collaboration.',
              ),
            ),
          ),
          b2bDirectConnectInbound: v.optional(
            v.pipe(
              v.union([
                MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
                v.nullable(v.object({})),
              ]),
              v.description(
                'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure B2B direct connect.',
              ),
            ),
          ),
          b2bDirectConnectOutbound: v.optional(
            v.pipe(
              v.union([
                MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
                v.nullable(v.object({})),
              ]),
              v.description(
                'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B direct connect.',
              ),
            ),
          ),
          inboundTrust: v.optional(
            v.pipe(
              v.union([
                MicrosoftGraphCrossTenantAccessPolicyInboundTrustSchema,
                v.nullable(v.object({})),
              ]),
              v.description(
                'Determines the partner-specific configuration for trusting other Conditional Access claims from external Azure AD organizations.',
              ),
            ),
          ),
          isServiceProvider: v.optional(
            v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Identifies whether the partner-specific configuration is a Cloud Service Provider for your organization.',
              ),
            ),
          ),
          tenantId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The tenant identifier for the partner Azure AD organization. Read-only. Key.',
              ),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesFeatureRolloutPolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'feature',
                'feature desc',
                'isAppliedToOrganization',
                'isAppliedToOrganization desc',
                'isEnabled',
                'isEnabled desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'feature',
                'isAppliedToOrganization',
                'isEnabled',
                'appliesTo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphFeatureRolloutPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPolicies: t.procedure
    .input(MicrosoftGraphFeatureRolloutPolicySchema)
    .output(MicrosoftGraphFeatureRolloutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(
      v.object({
        'featureRolloutPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'feature',
                'isAppliedToOrganization',
                'isEnabled',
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
    .output(MicrosoftGraphFeatureRolloutPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(v.object({ 'featureRolloutPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(
      v.object({
        'featureRolloutPolicy-id': v.string(),
        body: MicrosoftGraphFeatureRolloutPolicySchema,
      }),
    )
    .output(MicrosoftGraphFeatureRolloutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo: t.procedure
    .input(
      v.object({
        'featureRolloutPolicy-id': v.string(),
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo: t.procedure
    .input(
      v.object({
        'featureRolloutPolicy-id': v.string(),
        body: MicrosoftGraphDirectoryObjectSchema,
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToCount: t.procedure
    .input(
      v.object({
        'featureRolloutPolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef: t.procedure
    .input(
      v.object({
        'featureRolloutPolicy-id': v.string(),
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef: t.procedure
    .input(v.object({ 'featureRolloutPolicy-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        v.object({
          'featureRolloutPolicy-id': v.string(),
          isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(v.object({ value: v.array(MicrosoftGraphExtensionPropertySchema) })),
        ]),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetByIds:
    t.procedure
      .input(
        v.object({
          'featureRolloutPolicy-id': v.string(),
          ids: v.optional(v.array(v.string())),
          types: v.optional(v.array(v.nullable(v.string()))),
        }),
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        v.object({
          'featureRolloutPolicy-id': v.string(),
          displayName: v.optional(v.nullable(v.string())),
          entityType: v.optional(v.nullable(v.string())),
          mailNickname: v.optional(v.nullable(v.string())),
          onBehalfOfUserId: v.optional(
            v.nullable(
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
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToDirectoryObjectIdRef:
    t.procedure
      .input(
        v.object({
          'featureRolloutPolicy-id': v.string(),
          'directoryObject-id': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesHomeRealmDiscoveryPolicies: t.procedure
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesHomeRealmDiscoveryPolicies: t.procedure
    .input(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      v.object({
        'homeRealmDiscoveryPolicy-id': v.string(),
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
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(v.object({ 'homeRealmDiscoveryPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      v.object({
        'homeRealmDiscoveryPolicy-id': v.string(),
        body: MicrosoftGraphHomeRealmDiscoveryPolicySchema,
      }),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist(['id', 'deletedDateTime', 'description', 'displayName', 'isEnabled']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure
    .input(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema)
    .output(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'excludes',
                'includes',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'excludes', 'includes'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPermissionGrantPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPolicies: t.procedure
    .input(MicrosoftGraphPermissionGrantPolicySchema)
    .output(MicrosoftGraphPermissionGrantPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(
      v.object({
        'permissionGrantPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'excludes',
                'includes',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'excludes', 'includes'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPermissionGrantPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(v.object({ 'permissionGrantPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(
      v.object({
        'permissionGrantPolicy-id': v.string(),
        body: MicrosoftGraphPermissionGrantPolicySchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes: t.procedure
    .input(
      v.object({
        'permissionGrantPolicy-id': v.string(),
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
                'clientApplicationIds',
                'clientApplicationIds desc',
                'clientApplicationPublisherIds',
                'clientApplicationPublisherIds desc',
                'clientApplicationsFromVerifiedPublisherOnly',
                'clientApplicationsFromVerifiedPublisherOnly desc',
                'clientApplicationTenantIds',
                'clientApplicationTenantIds desc',
                'permissionClassification',
                'permissionClassification desc',
                'permissions',
                'permissions desc',
                'permissionType',
                'permissionType desc',
                'resourceApplication',
                'resourceApplication desc',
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
                'clientApplicationIds',
                'clientApplicationPublisherIds',
                'clientApplicationsFromVerifiedPublisherOnly',
                'clientApplicationTenantIds',
                'permissionClassification',
                'permissions',
                'permissionType',
                'resourceApplication',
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
    .output(MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes: t.procedure
    .input(
      v.object({
        'permissionGrantPolicy-id': v.string(),
        body: MicrosoftGraphPermissionGrantConditionSetSchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesCount: t.procedure
    .input(
      v.object({
        'permissionGrantPolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        v.object({
          'permissionGrantPolicy-id': v.string(),
          'permissionGrantConditionSet-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'clientApplicationIds',
                  'clientApplicationPublisherIds',
                  'clientApplicationsFromVerifiedPublisherOnly',
                  'clientApplicationTenantIds',
                  'permissionClassification',
                  'permissions',
                  'permissionType',
                  'resourceApplication',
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
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        v.object({
          'permissionGrantPolicy-id': v.string(),
          'permissionGrantConditionSet-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        v.object({
          'permissionGrantPolicy-id': v.string(),
          'permissionGrantConditionSet-id': v.string(),
          body: MicrosoftGraphPermissionGrantConditionSetSchema,
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes: t.procedure
    .input(
      v.object({
        'permissionGrantPolicy-id': v.string(),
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
                'clientApplicationIds',
                'clientApplicationIds desc',
                'clientApplicationPublisherIds',
                'clientApplicationPublisherIds desc',
                'clientApplicationsFromVerifiedPublisherOnly',
                'clientApplicationsFromVerifiedPublisherOnly desc',
                'clientApplicationTenantIds',
                'clientApplicationTenantIds desc',
                'permissionClassification',
                'permissionClassification desc',
                'permissions',
                'permissions desc',
                'permissionType',
                'permissionType desc',
                'resourceApplication',
                'resourceApplication desc',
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
                'clientApplicationIds',
                'clientApplicationPublisherIds',
                'clientApplicationsFromVerifiedPublisherOnly',
                'clientApplicationTenantIds',
                'permissionClassification',
                'permissions',
                'permissionType',
                'resourceApplication',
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
    .output(MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes: t.procedure
    .input(
      v.object({
        'permissionGrantPolicy-id': v.string(),
        body: MicrosoftGraphPermissionGrantConditionSetSchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesCount: t.procedure
    .input(
      v.object({
        'permissionGrantPolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        v.object({
          'permissionGrantPolicy-id': v.string(),
          'permissionGrantConditionSet-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'clientApplicationIds',
                  'clientApplicationPublisherIds',
                  'clientApplicationsFromVerifiedPublisherOnly',
                  'clientApplicationTenantIds',
                  'permissionClassification',
                  'permissions',
                  'permissionType',
                  'resourceApplication',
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
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        v.object({
          'permissionGrantPolicy-id': v.string(),
          'permissionGrantConditionSet-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        v.object({
          'permissionGrantPolicy-id': v.string(),
          'permissionGrantConditionSet-id': v.string(),
          body: MicrosoftGraphPermissionGrantConditionSetSchema,
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'scopeId',
                'scopeId desc',
                'scopeType',
                'scopeType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'isOrganizationDefault',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'scopeId',
                'scopeType',
                'effectiveRules',
                'rules',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'effectiveRules', 'rules'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPolicies: t.procedure
    .input(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'isOrganizationDefault',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'scopeId',
                'scopeType',
                'effectiveRules',
                'rules',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'effectiveRules', 'rules'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(v.object({ 'unifiedRoleManagementPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicy-id': v.string(),
        body: MicrosoftGraphUnifiedRoleManagementPolicySchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicy-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'target', 'target desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'target'])),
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
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicy-id': v.string(),
        body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesCount: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleManagementPolicy-id': v.string(),
          'unifiedRoleManagementPolicyRule-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'target'])),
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
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleManagementPolicy-id': v.string(),
          'unifiedRoleManagementPolicyRule-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleManagementPolicy-id': v.string(),
          'unifiedRoleManagementPolicyRule-id': v.string(),
          body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicy-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'target', 'target desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'target'])),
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
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicy-id': v.string(),
        body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesCount: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleManagementPolicy-id': v.string(),
          'unifiedRoleManagementPolicyRule-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'target'])),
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
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleManagementPolicy-id': v.string(),
          'unifiedRoleManagementPolicyRule-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleManagementPolicy-id': v.string(),
          'unifiedRoleManagementPolicyRule-id': v.string(),
          body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPolicyAssignments: t.procedure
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
                'policyId',
                'policyId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scopeId',
                'scopeId desc',
                'scopeType',
                'scopeType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist(['id', 'policyId', 'roleDefinitionId', 'scopeId', 'scopeType', 'policy']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'policy'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPolicyAssignments: t.procedure
    .input(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicyAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'policyId', 'roleDefinitionId', 'scopeId', 'scopeType', 'policy']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'policy'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(v.object({ 'unifiedRoleManagementPolicyAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      v.object({
        'unifiedRoleManagementPolicyAssignment-id': v.string(),
        body: MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentIdPolicy:
    t.procedure
      .input(
        v.object({
          'unifiedRoleManagementPolicyAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'description',
                  'displayName',
                  'isOrganizationDefault',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'scopeId',
                  'scopeType',
                  'effectiveRules',
                  'rules',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'effectiveRules', 'rules'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesTokenIssuancePolicies: t.procedure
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesTokenIssuancePolicies: t.procedure
    .input(MicrosoftGraphTokenIssuancePolicySchema)
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenIssuancePoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      v.object({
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
  deletePoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(v.object({ 'tokenIssuancePolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      v.object({
        'tokenIssuancePolicy-id': v.string(),
        body: MicrosoftGraphTokenIssuancePolicySchema,
      }),
    )
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePolicies: t.procedure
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appliesTo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesTokenLifetimePolicies: t.procedure
    .input(MicrosoftGraphTokenLifetimePolicySchema)
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      v.object({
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
  deletePoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(v.object({ 'tokenLifetimePolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      v.object({
        'tokenLifetimePolicy-id': v.string(),
        body: MicrosoftGraphTokenLifetimePolicySchema,
      }),
    )
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
