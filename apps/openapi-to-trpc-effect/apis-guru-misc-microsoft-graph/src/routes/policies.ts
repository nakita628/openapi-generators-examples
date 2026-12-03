import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPolicyRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPolicyRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPolicyRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphActivityBasedTimeoutPolicyCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesActivityBasedTimeoutPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphActivityBasedTimeoutPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphActivityBasedTimeoutPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPoliciesCount: t.procedure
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
  getPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'activityBasedTimeoutPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphActivityBasedTimeoutPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'activityBasedTimeoutPolicy-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'activityBasedTimeoutPolicy-id': Schema.String,
          body: MicrosoftGraphActivityBasedTimeoutPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphActivityBasedTimeoutPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAdminConsentRequestPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'isEnabled',
                'notifyReviewers',
                'remindersEnabled',
                'requestDurationInDays',
                'reviewers',
                'version',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAdminConsentRequestPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAdminConsentRequestPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAdminConsentRequestPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAdminConsentRequestPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAdminConsentRequestPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationFlowsPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'description', 'displayName', 'selfServiceSignUp']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationFlowsPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthenticationFlowsPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthenticationFlowsPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationFlowsPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationFlowsPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'policyVersion',
                'reconfirmationInDays',
                'registrationEnforcement',
                'authenticationMethodConfigurations',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'authenticationMethodConfigurations'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodsPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthenticationMethodsPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthenticationMethodsPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodsPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodsPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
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
            Schema.Array(Schema.Literals(['id', 'id desc', 'state', 'state desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'state'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodConfigurationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount: t.procedure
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
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'authenticationMethodConfiguration-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'state'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodConfigurationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'authenticationMethodConfiguration-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'authenticationMethodConfiguration-id': Schema.String,
            body: MicrosoftGraphAuthenticationMethodConfigurationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodConfigurationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesAuthorizationPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthorizationPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthorizationPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthorizationPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAuthorizationPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthorizationPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesClaimsMappingPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphClaimsMappingPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphClaimsMappingPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPoliciesCount: t.procedure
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
  getPoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'claimsMappingPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphClaimsMappingPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'claimsMappingPolicy-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'claimsMappingPolicy-id': Schema.String,
          body: MicrosoftGraphClaimsMappingPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphClaimsMappingPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPolicies: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesConditionalAccessPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPoliciesCount: t.procedure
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
  getPoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'conditionalAccessPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'conditionalAccessPolicy-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'conditionalAccessPolicy-id': Schema.String,
          body: MicrosoftGraphConditionalAccessPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'allowedCloudEndpoints',
                'default',
                'partners',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'default', 'partners'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesCrossTenantAccessPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesCrossTenantAccessPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'b2bCollaborationInbound',
                'b2bCollaborationOutbound',
                'b2bDirectConnectInbound',
                'b2bDirectConnectOutbound',
                'inboundTrust',
                'isServiceDefault',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesCrossTenantAccessPolicyDefault: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesCrossTenantAccessPolicyDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesCrossTenantAccessPolicyDefaultMicrosoftGraphResetToSystemDefault:
    t.procedure.mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartners: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'b2bCollaborationInbound',
                'b2bCollaborationOutbound',
                'b2bDirectConnectInbound',
                'b2bDirectConnectOutbound',
                'inboundTrust',
                'isServiceProvider',
                'tenantId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesCrossTenantAccessPolicyPartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartnersCount: t.procedure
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
  getPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'crossTenantAccessPolicyConfigurationPartner-tenantId': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'b2bCollaborationInbound',
                  'b2bCollaborationOutbound',
                  'b2bDirectConnectInbound',
                  'b2bDirectConnectOutbound',
                  'inboundTrust',
                  'isServiceProvider',
                  'tenantId',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'crossTenantAccessPolicyConfigurationPartner-tenantId': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'crossTenantAccessPolicyConfigurationPartner-tenantId': Schema.String,
            '@odata.type': Schema.String,
            b2bCollaborationInbound: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
                Schema.NullOr(Schema.Struct({})),
              ]).annotate({
                description:
                  'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure AD B2B collaboration.',
              }),
            ),
            b2bCollaborationOutbound: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
                Schema.NullOr(Schema.Struct({})),
              ]).annotate({
                description:
                  'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B collaboration.',
              }),
            ),
            b2bDirectConnectInbound: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
                Schema.NullOr(Schema.Struct({})),
              ]).annotate({
                description:
                  'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure B2B direct connect.',
              }),
            ),
            b2bDirectConnectOutbound: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
                Schema.NullOr(Schema.Struct({})),
              ]).annotate({
                description:
                  'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B direct connect.',
              }),
            ),
            inboundTrust: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphCrossTenantAccessPolicyInboundTrustSchema,
                Schema.NullOr(Schema.Struct({})),
              ]).annotate({
                description:
                  'Determines the partner-specific configuration for trusting other Conditional Access claims from external Azure AD organizations.',
              }),
            ),
            isServiceProvider: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Identifies whether the partner-specific configuration is a Cloud Service Provider for your organization.',
              }),
            ),
            tenantId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The tenant identifier for the partner Azure AD organization. Read-only. Key.',
              }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesFeatureRolloutPolicies: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'feature',
                'isAppliedToOrganization',
                'isEnabled',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFeatureRolloutPolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphFeatureRolloutPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFeatureRolloutPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesCount: t.procedure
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
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'featureRolloutPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'feature',
                'isAppliedToOrganization',
                'isEnabled',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFeatureRolloutPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'featureRolloutPolicy-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'featureRolloutPolicy-id': Schema.String,
          body: MicrosoftGraphFeatureRolloutPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFeatureRolloutPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'featureRolloutPolicy-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'featureRolloutPolicy-id': Schema.String,
          body: MicrosoftGraphDirectoryObjectSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'featureRolloutPolicy-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'featureRolloutPolicy-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'featureRolloutPolicy-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'featureRolloutPolicy-id': Schema.String,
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetByIds:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'featureRolloutPolicy-id': Schema.String,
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
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'featureRolloutPolicy-id': Schema.String,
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
  deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToDirectoryObjectIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'featureRolloutPolicy-id': Schema.String,
            'directoryObject-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesHomeRealmDiscoveryPolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesHomeRealmDiscoveryPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphHomeRealmDiscoveryPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphHomeRealmDiscoveryPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesHomeRealmDiscoveryPoliciesCount: t.procedure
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
  getPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'homeRealmDiscoveryPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphHomeRealmDiscoveryPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'homeRealmDiscoveryPolicy-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'homeRealmDiscoveryPolicy-id': Schema.String,
          body: MicrosoftGraphHomeRealmDiscoveryPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphHomeRealmDiscoveryPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'deletedDateTime', 'description', 'displayName', 'isEnabled']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema))
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'excludes',
                'includes',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'excludes', 'includes'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantPolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesCount: t.procedure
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
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'permissionGrantPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'excludes',
                'includes',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'excludes', 'includes'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'permissionGrantPolicy-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'permissionGrantPolicy-id': Schema.String,
          body: MicrosoftGraphPermissionGrantPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'permissionGrantPolicy-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'permissionGrantPolicy-id': Schema.String,
          body: MicrosoftGraphPermissionGrantConditionSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantConditionSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'permissionGrantPolicy-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'permissionGrantPolicy-id': Schema.String,
            'permissionGrantConditionSet-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantConditionSetSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'permissionGrantPolicy-id': Schema.String,
            'permissionGrantConditionSet-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'permissionGrantPolicy-id': Schema.String,
            'permissionGrantConditionSet-id': Schema.String,
            body: MicrosoftGraphPermissionGrantConditionSetSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantConditionSetSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'permissionGrantPolicy-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'permissionGrantPolicy-id': Schema.String,
          body: MicrosoftGraphPermissionGrantConditionSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantConditionSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'permissionGrantPolicy-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'permissionGrantPolicy-id': Schema.String,
            'permissionGrantConditionSet-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantConditionSetSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'permissionGrantPolicy-id': Schema.String,
            'permissionGrantConditionSet-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'permissionGrantPolicy-id': Schema.String,
            'permissionGrantConditionSet-id': Schema.String,
            body: MicrosoftGraphPermissionGrantConditionSetSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionGrantConditionSetSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPolicies: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'effectiveRules', 'rules'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesCount: t.procedure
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
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'effectiveRules', 'rules'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'unifiedRoleManagementPolicy-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicy-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleManagementPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicy-id': Schema.String,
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
            Schema.Array(Schema.Literals(['id', 'id desc', 'target', 'target desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicy-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicy-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleManagementPolicy-id': Schema.String,
            'unifiedRoleManagementPolicyRule-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleManagementPolicy-id': Schema.String,
            'unifiedRoleManagementPolicyRule-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleManagementPolicy-id': Schema.String,
            'unifiedRoleManagementPolicyRule-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicy-id': Schema.String,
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
            Schema.Array(Schema.Literals(['id', 'id desc', 'target', 'target desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicy-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicy-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleManagementPolicy-id': Schema.String,
            'unifiedRoleManagementPolicyRule-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleManagementPolicy-id': Schema.String,
            'unifiedRoleManagementPolicyRule-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleManagementPolicy-id': Schema.String,
            'unifiedRoleManagementPolicyRule-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPolicyAssignments: t.procedure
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
                'policyId',
                'policyId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scopeId',
                'scopeId desc',
                'scopeType',
                'scopeType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'policyId',
                'roleDefinitionId',
                'scopeId',
                'scopeType',
                'policy',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'policy'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleManagementPolicyAssignmentCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPolicyAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsCount: t.procedure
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
  getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicyAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'policyId',
                'roleDefinitionId',
                'scopeId',
                'scopeType',
                'policy',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'policy'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'unifiedRoleManagementPolicyAssignment-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleManagementPolicyAssignment-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentIdPolicy:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleManagementPolicyAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'effectiveRules', 'rules'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleManagementPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesTokenIssuancePolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesTokenIssuancePolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTokenIssuancePolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenIssuancePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenIssuancePoliciesCount: t.procedure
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
  getPoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tokenIssuancePolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenIssuancePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'tokenIssuancePolicy-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tokenIssuancePolicy-id': Schema.String,
          body: MicrosoftGraphTokenIssuancePolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenIssuancePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePolicies: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesTokenLifetimePolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTokenLifetimePolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenLifetimePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePoliciesCount: t.procedure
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
  getPoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tokenLifetimePolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenLifetimePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'tokenLifetimePolicy-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tokenLifetimePolicy-id': Schema.String,
          body: MicrosoftGraphTokenLifetimePolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenLifetimePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
