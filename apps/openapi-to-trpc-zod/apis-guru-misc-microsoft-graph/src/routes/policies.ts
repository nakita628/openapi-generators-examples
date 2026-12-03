import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      z.object({
        'activityBasedTimeoutPolicy-id': z.string(),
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
    .output(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(z.object({ 'activityBasedTimeoutPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      z.object({
        'activityBasedTimeoutPolicy-id': z.string(),
        body: MicrosoftGraphActivityBasedTimeoutPolicySchema,
      }),
    )
    .output(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAdminConsentRequestPolicy: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'isEnabled',
              'notifyReviewers',
              'remindersEnabled',
              'requestDurationInDays',
              'reviewers',
              'version',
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
      z.object({
        $select: z
          .array(z.enum(['id', 'description', 'displayName', 'selfServiceSignUp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'policyVersion',
              'reconfirmationInDays',
              'registrationEnforcement',
              'authenticationMethodConfigurations',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'authenticationMethodConfigurations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'state', 'state desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'state']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        z.object({
          'authenticationMethodConfiguration-id': z.string(),
          $select: z
            .array(z.enum(['id', 'state']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(z.object({ 'authenticationMethodConfiguration-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        z.object({
          'authenticationMethodConfiguration-id': z.string(),
          body: MicrosoftGraphAuthenticationMethodConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesAuthorizationPolicy: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
  postPoliciesClaimsMappingPolicies: t.procedure
    .input(MicrosoftGraphClaimsMappingPolicySchema)
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(
      z.object({
        'claimsMappingPolicy-id': z.string(),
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
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(z.object({ 'claimsMappingPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(
      z.object({
        'claimsMappingPolicy-id': z.string(),
        body: MicrosoftGraphClaimsMappingPolicySchema,
      }),
    )
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPolicies: t.procedure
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      z.object({
        'conditionalAccessPolicy-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(z.object({ 'conditionalAccessPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      z.object({
        'conditionalAccessPolicy-id': z.string(),
        body: MicrosoftGraphConditionalAccessPolicySchema,
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicy: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'allowedCloudEndpoints',
              'default',
              'partners',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'default', 'partners']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'b2bCollaborationInbound',
              'b2bCollaborationOutbound',
              'b2bDirectConnectInbound',
              'b2bDirectConnectOutbound',
              'inboundTrust',
              'isServiceDefault',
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'b2bCollaborationInbound',
              'b2bCollaborationOutbound',
              'b2bDirectConnectInbound',
              'b2bDirectConnectOutbound',
              'inboundTrust',
              'isServiceProvider',
              'tenantId',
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        z.object({
          'crossTenantAccessPolicyConfigurationPartner-tenantId': z.string(),
          $select: z
            .array(
              z.enum([
                'b2bCollaborationInbound',
                'b2bCollaborationOutbound',
                'b2bDirectConnectInbound',
                'b2bDirectConnectOutbound',
                'inboundTrust',
                'isServiceProvider',
                'tenantId',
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
      .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(z.object({ 'crossTenantAccessPolicyConfigurationPartner-tenantId': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        z.object({
          'crossTenantAccessPolicyConfigurationPartner-tenantId': z.string(),
          '@odata.type': z.string(),
          b2bCollaborationInbound: z
            .union([MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema, z.object({}).nullable()])
            .meta({
              description:
                'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure AD B2B collaboration.',
            })
            .exactOptional(),
          b2bCollaborationOutbound: z
            .union([MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema, z.object({}).nullable()])
            .meta({
              description:
                'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B collaboration.',
            })
            .exactOptional(),
          b2bDirectConnectInbound: z
            .union([MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema, z.object({}).nullable()])
            .meta({
              description:
                'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure B2B direct connect.',
            })
            .exactOptional(),
          b2bDirectConnectOutbound: z
            .union([MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema, z.object({}).nullable()])
            .meta({
              description:
                'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B direct connect.',
            })
            .exactOptional(),
          inboundTrust: z
            .union([
              MicrosoftGraphCrossTenantAccessPolicyInboundTrustSchema,
              z.object({}).nullable(),
            ])
            .meta({
              description:
                'Determines the partner-specific configuration for trusting other Conditional Access claims from external Azure AD organizations.',
            })
            .exactOptional(),
          isServiceProvider: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Identifies whether the partner-specific configuration is a Cloud Service Provider for your organization.',
            })
            .exactOptional(),
          tenantId: z
            .string()
            .meta({
              description:
                'The tenant identifier for the partner Azure AD organization. Read-only. Key.',
            })
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesFeatureRolloutPolicies: t.procedure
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'feature',
              'isAppliedToOrganization',
              'isEnabled',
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(
      z.object({
        'featureRolloutPolicy-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'feature',
              'isAppliedToOrganization',
              'isEnabled',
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
    .output(MicrosoftGraphFeatureRolloutPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(z.object({ 'featureRolloutPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(
      z.object({
        'featureRolloutPolicy-id': z.string(),
        body: MicrosoftGraphFeatureRolloutPolicySchema,
      }),
    )
    .output(MicrosoftGraphFeatureRolloutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo: t.procedure
    .input(
      z.object({
        'featureRolloutPolicy-id': z.string(),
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo: t.procedure
    .input(
      z.object({
        'featureRolloutPolicy-id': z.string(),
        body: MicrosoftGraphDirectoryObjectSchema,
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToCount: t.procedure
    .input(
      z.object({
        'featureRolloutPolicy-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef: t.procedure
    .input(
      z.object({
        'featureRolloutPolicy-id': z.string(),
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef: t.procedure
    .input(
      z.object({ 'featureRolloutPolicy-id': z.string(), '@odata.id': z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        z.object({
          'featureRolloutPolicy-id': z.string(),
          isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional(),
        }),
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetByIds:
    t.procedure
      .input(
        z.object({
          'featureRolloutPolicy-id': z.string(),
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        z.object({
          'featureRolloutPolicy-id': z.string(),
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
  deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToDirectoryObjectIdRef:
    t.procedure
      .input(
        z.object({
          'featureRolloutPolicy-id': z.string(),
          'directoryObject-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesHomeRealmDiscoveryPolicies: t.procedure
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
  postPoliciesHomeRealmDiscoveryPolicies: t.procedure
    .input(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      z.object({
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
  deletePoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(z.object({ 'homeRealmDiscoveryPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      z.object({
        'homeRealmDiscoveryPolicy-id': z.string(),
        body: MicrosoftGraphHomeRealmDiscoveryPolicySchema,
      }),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['id', 'deletedDateTime', 'description', 'displayName', 'isEnabled']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum(['id', 'deletedDateTime', 'description', 'displayName', 'excludes', 'includes']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'excludes', 'includes']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(
      z.object({
        'permissionGrantPolicy-id': z.string(),
        $select: z
          .array(
            z.enum(['id', 'deletedDateTime', 'description', 'displayName', 'excludes', 'includes']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'excludes', 'includes']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPermissionGrantPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(z.object({ 'permissionGrantPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(
      z.object({
        'permissionGrantPolicy-id': z.string(),
        body: MicrosoftGraphPermissionGrantPolicySchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes: t.procedure
    .input(
      z.object({
        'permissionGrantPolicy-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes: t.procedure
    .input(
      z.object({
        'permissionGrantPolicy-id': z.string(),
        body: MicrosoftGraphPermissionGrantConditionSetSchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesCount: t.procedure
    .input(
      z.object({
        'permissionGrantPolicy-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        z.object({
          'permissionGrantPolicy-id': z.string(),
          'permissionGrantConditionSet-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        z.object({
          'permissionGrantPolicy-id': z.string(),
          'permissionGrantConditionSet-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        z.object({
          'permissionGrantPolicy-id': z.string(),
          'permissionGrantConditionSet-id': z.string(),
          body: MicrosoftGraphPermissionGrantConditionSetSchema,
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes: t.procedure
    .input(
      z.object({
        'permissionGrantPolicy-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes: t.procedure
    .input(
      z.object({
        'permissionGrantPolicy-id': z.string(),
        body: MicrosoftGraphPermissionGrantConditionSetSchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesCount: t.procedure
    .input(
      z.object({
        'permissionGrantPolicy-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        z.object({
          'permissionGrantPolicy-id': z.string(),
          'permissionGrantConditionSet-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        z.object({
          'permissionGrantPolicy-id': z.string(),
          'permissionGrantConditionSet-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        z.object({
          'permissionGrantPolicy-id': z.string(),
          'permissionGrantConditionSet-id': z.string(),
          body: MicrosoftGraphPermissionGrantConditionSetSchema,
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPolicies: t.procedure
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'effectiveRules', 'rules']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicy-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'effectiveRules', 'rules']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(z.object({ 'unifiedRoleManagementPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicy-id': z.string(),
        body: MicrosoftGraphUnifiedRoleManagementPolicySchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicy-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'target', 'target desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'target']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicy-id': z.string(),
        body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesCount: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicy-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleManagementPolicy-id': z.string(),
          'unifiedRoleManagementPolicyRule-id': z.string(),
          $select: z
            .array(z.enum(['id', 'target']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleManagementPolicy-id': z.string(),
          'unifiedRoleManagementPolicyRule-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleManagementPolicy-id': z.string(),
          'unifiedRoleManagementPolicyRule-id': z.string(),
          body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicy-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'target', 'target desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'target']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicy-id': z.string(),
        body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesCount: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicy-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleManagementPolicy-id': z.string(),
          'unifiedRoleManagementPolicyRule-id': z.string(),
          $select: z
            .array(z.enum(['id', 'target']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleManagementPolicy-id': z.string(),
          'unifiedRoleManagementPolicyRule-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleManagementPolicy-id': z.string(),
          'unifiedRoleManagementPolicyRule-id': z.string(),
          body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPolicyAssignments: t.procedure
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
              'policyId',
              'policyId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scopeId',
              'scopeId desc',
              'scopeType',
              'scopeType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'policyId', 'roleDefinitionId', 'scopeId', 'scopeType', 'policy']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'policy']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicyAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'policyId', 'roleDefinitionId', 'scopeId', 'scopeType', 'policy']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'policy']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(z.object({ 'unifiedRoleManagementPolicyAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      z.object({
        'unifiedRoleManagementPolicyAssignment-id': z.string(),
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
        z.object({
          'unifiedRoleManagementPolicyAssignment-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'effectiveRules', 'rules']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesTokenIssuancePolicies: t.procedure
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
  postPoliciesTokenIssuancePolicies: t.procedure
    .input(MicrosoftGraphTokenIssuancePolicySchema)
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenIssuancePoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      z.object({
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
  deletePoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(z.object({ 'tokenIssuancePolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      z.object({
        'tokenIssuancePolicy-id': z.string(),
        body: MicrosoftGraphTokenIssuancePolicySchema,
      }),
    )
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePolicies: t.procedure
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
  postPoliciesTokenLifetimePolicies: t.procedure
    .input(MicrosoftGraphTokenLifetimePolicySchema)
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      z.object({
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
  deletePoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(z.object({ 'tokenLifetimePolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      z.object({
        'tokenLifetimePolicy-id': z.string(),
        body: MicrosoftGraphTokenLifetimePolicySchema,
      }),
    )
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
