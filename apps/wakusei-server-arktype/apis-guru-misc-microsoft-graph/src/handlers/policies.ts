import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphActivityBasedTimeoutPolicySchema,
  MicrosoftGraphAdminConsentRequestPolicySchema,
  MicrosoftGraphAuthenticationFlowsPolicySchema,
  MicrosoftGraphAuthenticationMethodConfigurationSchema,
  MicrosoftGraphAuthenticationMethodsPolicySchema,
  MicrosoftGraphAuthorizationPolicySchema,
  MicrosoftGraphClaimsMappingPolicySchema,
  MicrosoftGraphConditionalAccessPolicySchema,
  MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
  MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema,
  MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema,
  MicrosoftGraphCrossTenantAccessPolicyInboundTrustSchema,
  MicrosoftGraphCrossTenantAccessPolicySchema,
  MicrosoftGraphFeatureRolloutPolicySchema,
  MicrosoftGraphHomeRealmDiscoveryPolicySchema,
  MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema,
  MicrosoftGraphPermissionGrantPolicySchema,
  MicrosoftGraphPolicyRootSchema,
  MicrosoftGraphTokenIssuancePolicySchema,
  MicrosoftGraphTokenLifetimePolicySchema,
  MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema,
  MicrosoftGraphUnifiedRoleManagementPolicySchema,
} from '../components'

export const getPolicies = os
  .route({
    method: 'GET',
    path: '/policies',
    tags: ['policies.policyRoot'],
    summary: 'Get policies',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPolicies = os
  .route({
    method: 'PATCH',
    path: '/policies',
    tags: ['policies.policyRoot'],
    summary: 'Update policies',
  })
  .input(MicrosoftGraphPolicyRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesActivityBasedTimeoutPolicies = os
  .route({
    method: 'GET',
    path: '/policies/activityBasedTimeoutPolicies',
    tags: ['policies.activityBasedTimeoutPolicy'],
    summary: 'List activityBasedTimeoutPolicies',
    description: 'Get a list of activityBasedTimeoutPolicy objects.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesActivityBasedTimeoutPolicies = os
  .route({
    method: 'POST',
    path: '/policies/activityBasedTimeoutPolicies',
    tags: ['policies.activityBasedTimeoutPolicy'],
    summary: 'Create activityBasedTimeoutPolicy',
    description: 'Create a new activityBasedTimeoutPolicy object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphActivityBasedTimeoutPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesActivityBasedTimeoutPoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/activityBasedTimeoutPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId = os
  .route({
    method: 'GET',
    path: '/policies/activityBasedTimeoutPolicies/{activityBasedTimeoutPolicy-id}',
    tags: ['policies.activityBasedTimeoutPolicy'],
    summary: 'Get activityBasedTimeoutPolicies from policies',
    description: 'The policy that controls the idle time out for web sessions for applications.',
  })
  .input(
    type({
      'activityBasedTimeoutPolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/activityBasedTimeoutPolicies/{activityBasedTimeoutPolicy-id}',
    tags: ['policies.activityBasedTimeoutPolicy'],
    summary: 'Delete navigation property activityBasedTimeoutPolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'activityBasedTimeoutPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/activityBasedTimeoutPolicies/{activityBasedTimeoutPolicy-id}',
    tags: ['policies.activityBasedTimeoutPolicy'],
    summary: 'Update the navigation property activityBasedTimeoutPolicies in policies',
  })
  .input(type({ 'activityBasedTimeoutPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAdminConsentRequestPolicy = os
  .route({
    method: 'GET',
    path: '/policies/adminConsentRequestPolicy',
    tags: ['policies.adminConsentRequestPolicy'],
    summary: 'Get adminConsentRequestPolicy',
    description: 'Read the properties and relationships of an adminConsentRequestPolicy object.',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'isEnabled' | 'notifyReviewers' | 'remindersEnabled' | 'requestDurationInDays' | 'reviewers' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesAdminConsentRequestPolicy = os
  .route({
    method: 'DELETE',
    path: '/policies/adminConsentRequestPolicy',
    tags: ['policies.adminConsentRequestPolicy'],
    summary: 'Delete navigation property adminConsentRequestPolicy for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesAdminConsentRequestPolicy = os
  .route({
    method: 'PATCH',
    path: '/policies/adminConsentRequestPolicy',
    tags: ['policies.adminConsentRequestPolicy'],
    summary: 'Update adminConsentRequestPolicy',
    description: 'Update the properties of an adminConsentRequestPolicy object.',
  })
  .input(MicrosoftGraphAdminConsentRequestPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAuthenticationFlowsPolicy = os
  .route({
    method: 'GET',
    path: '/policies/authenticationFlowsPolicy',
    tags: ['policies.authenticationFlowsPolicy'],
    summary: 'Get authenticationFlowsPolicy',
    description: 'Read the properties and relationships of an authenticationFlowsPolicy object.',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'description' | 'displayName' | 'selfServiceSignUp'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesAuthenticationFlowsPolicy = os
  .route({
    method: 'DELETE',
    path: '/policies/authenticationFlowsPolicy',
    tags: ['policies.authenticationFlowsPolicy'],
    summary: 'Delete navigation property authenticationFlowsPolicy for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesAuthenticationFlowsPolicy = os
  .route({
    method: 'PATCH',
    path: '/policies/authenticationFlowsPolicy',
    tags: ['policies.authenticationFlowsPolicy'],
    summary: 'Update authenticationFlowsPolicy',
    description:
      'Update the **selfServiceSignUp** property of an authenticationFlowsPolicy object. The properties **id**, **type**, and **description** cannot be modified.',
  })
  .input(MicrosoftGraphAuthenticationFlowsPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAuthenticationMethodsPolicy = os
  .route({
    method: 'GET',
    path: '/policies/authenticationMethodsPolicy',
    tags: ['policies.authenticationMethodsPolicy'],
    summary: 'Get authenticationMethodsPolicy',
    description: 'Read the properties and relationships of an authenticationMethodsPolicy object.',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'policyVersion' | 'reconfirmationInDays' | 'registrationEnforcement' | 'authenticationMethodConfigurations'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'authenticationMethodConfigurations'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesAuthenticationMethodsPolicy = os
  .route({
    method: 'DELETE',
    path: '/policies/authenticationMethodsPolicy',
    tags: ['policies.authenticationMethodsPolicy'],
    summary: 'Delete navigation property authenticationMethodsPolicy for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesAuthenticationMethodsPolicy = os
  .route({
    method: 'PATCH',
    path: '/policies/authenticationMethodsPolicy',
    tags: ['policies.authenticationMethodsPolicy'],
    summary: 'Update authenticationMethodsPolicy',
    description: 'Update the properties of an authenticationMethodsPolicy object.',
  })
  .input(MicrosoftGraphAuthenticationMethodsPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurations = os
  .route({
    method: 'GET',
    path: '/policies/authenticationMethodsPolicy/authenticationMethodConfigurations',
    tags: ['policies.authenticationMethodsPolicy'],
    summary: 'Get authenticationMethodConfigurations from policies',
    description:
      'Represents the settings for each authentication method. Automatically expanded on GET /policies/authenticationMethodsPolicy.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc' | 'state' | 'state desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'state'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurations = os
  .route({
    method: 'POST',
    path: '/policies/authenticationMethodsPolicy/authenticationMethodConfigurations',
    tags: ['policies.authenticationMethodsPolicy'],
    summary: 'Create new navigation property to authenticationMethodConfigurations for policies',
    successStatus: 201,
  })
  .input(MicrosoftGraphAuthenticationMethodConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount = os
  .route({
    method: 'GET',
    path: '/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os
    .route({
      method: 'GET',
      path: '/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
      tags: ['policies.authenticationMethodsPolicy'],
      summary: 'Get authenticationMethodConfigurations from policies',
      description:
        'Represents the settings for each authentication method. Automatically expanded on GET /policies/authenticationMethodsPolicy.',
    })
    .input(
      type({
        'authenticationMethodConfiguration-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'state'")
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os
    .route({
      method: 'DELETE',
      path: '/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
      tags: ['policies.authenticationMethodsPolicy'],
      summary: 'Delete navigation property authenticationMethodConfigurations for policies',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ 'authenticationMethodConfiguration-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os
    .route({
      method: 'PATCH',
      path: '/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
      tags: ['policies.authenticationMethodsPolicy'],
      summary: 'Update the navigation property authenticationMethodConfigurations in policies',
    })
    .input(type({ 'authenticationMethodConfiguration-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAuthorizationPolicy = os
  .route({
    method: 'GET',
    path: '/policies/authorizationPolicy',
    tags: ['policies.authorizationPolicy'],
    summary: 'Get authorizationPolicy from policies',
    description: 'The policy that controls Azure AD authorization settings.',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'allowedToSignUpEmailBasedSubscriptions' | 'allowedToUseSSPR' | 'allowEmailVerifiedUsersToJoinOrganization' | 'allowInvitesFrom' | 'blockMsolPowerShell' | 'defaultUserRolePermissions' | 'guestUserRoleId'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesAuthorizationPolicy = os
  .route({
    method: 'DELETE',
    path: '/policies/authorizationPolicy',
    tags: ['policies.authorizationPolicy'],
    summary: 'Delete navigation property authorizationPolicy for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesAuthorizationPolicy = os
  .route({
    method: 'PATCH',
    path: '/policies/authorizationPolicy',
    tags: ['policies.authorizationPolicy'],
    summary: 'Update authorizationPolicy',
    description: 'Update the properties of an authorizationPolicy object.',
  })
  .input(MicrosoftGraphAuthorizationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesClaimsMappingPolicies = os
  .route({
    method: 'GET',
    path: '/policies/claimsMappingPolicies',
    tags: ['policies.claimsMappingPolicy'],
    summary: 'List claimsMappingPolicies',
    description: 'Get a list of claimsMappingPolicy objects.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesClaimsMappingPolicies = os
  .route({
    method: 'POST',
    path: '/policies/claimsMappingPolicies',
    tags: ['policies.claimsMappingPolicy'],
    summary: 'Create claimsMappingPolicy',
    description: 'Create a new claimsMappingPolicy object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphClaimsMappingPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesClaimsMappingPoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/claimsMappingPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesClaimsMappingPoliciesClaimsMappingPolicyId = os
  .route({
    method: 'GET',
    path: '/policies/claimsMappingPolicies/{claimsMappingPolicy-id}',
    tags: ['policies.claimsMappingPolicy'],
    summary: 'Get claimsMappingPolicies from policies',
    description:
      'The claim-mapping policies for WS-Fed, SAML, OAuth 2.0, and OpenID Connect protocols, for tokens issued to a specific application.',
  })
  .input(
    type({
      'claimsMappingPolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesClaimsMappingPoliciesClaimsMappingPolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/claimsMappingPolicies/{claimsMappingPolicy-id}',
    tags: ['policies.claimsMappingPolicy'],
    summary: 'Delete navigation property claimsMappingPolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'claimsMappingPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesClaimsMappingPoliciesClaimsMappingPolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/claimsMappingPolicies/{claimsMappingPolicy-id}',
    tags: ['policies.claimsMappingPolicy'],
    summary: 'Update the navigation property claimsMappingPolicies in policies',
  })
  .input(type({ 'claimsMappingPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesConditionalAccessPolicies = os
  .route({
    method: 'GET',
    path: '/policies/conditionalAccessPolicies',
    tags: ['policies.conditionalAccessPolicy'],
    summary: 'Get conditionalAccessPolicies from policies',
    description: 'The custom rules that define an access scenario.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'conditions' | 'createdDateTime' | 'description' | 'displayName' | 'grantControls' | 'modifiedDateTime' | 'sessionControls' | 'state'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesConditionalAccessPolicies = os
  .route({
    method: 'POST',
    path: '/policies/conditionalAccessPolicies',
    tags: ['policies.conditionalAccessPolicy'],
    summary: 'Create new navigation property to conditionalAccessPolicies for policies',
    successStatus: 201,
  })
  .input(MicrosoftGraphConditionalAccessPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesConditionalAccessPoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/conditionalAccessPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesConditionalAccessPoliciesConditionalAccessPolicyId = os
  .route({
    method: 'GET',
    path: '/policies/conditionalAccessPolicies/{conditionalAccessPolicy-id}',
    tags: ['policies.conditionalAccessPolicy'],
    summary: 'Get conditionalAccessPolicies from policies',
    description: 'The custom rules that define an access scenario.',
  })
  .input(
    type({
      'conditionalAccessPolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'conditions' | 'createdDateTime' | 'description' | 'displayName' | 'grantControls' | 'modifiedDateTime' | 'sessionControls' | 'state'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesConditionalAccessPoliciesConditionalAccessPolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/conditionalAccessPolicies/{conditionalAccessPolicy-id}',
    tags: ['policies.conditionalAccessPolicy'],
    summary: 'Delete navigation property conditionalAccessPolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'conditionalAccessPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesConditionalAccessPoliciesConditionalAccessPolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/conditionalAccessPolicies/{conditionalAccessPolicy-id}',
    tags: ['policies.conditionalAccessPolicy'],
    summary: 'Update the navigation property conditionalAccessPolicies in policies',
  })
  .input(type({ 'conditionalAccessPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesCrossTenantAccessPolicy = os
  .route({
    method: 'GET',
    path: '/policies/crossTenantAccessPolicy',
    tags: ['policies.crossTenantAccessPolicy'],
    summary: 'Get crossTenantAccessPolicy',
    description: 'Read the properties and relationships of a crossTenantAccessPolicy object.',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'allowedCloudEndpoints' | 'default' | 'partners'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'default' | 'partners'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesCrossTenantAccessPolicy = os
  .route({
    method: 'DELETE',
    path: '/policies/crossTenantAccessPolicy',
    tags: ['policies.crossTenantAccessPolicy'],
    summary: 'Delete navigation property crossTenantAccessPolicy for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesCrossTenantAccessPolicy = os
  .route({
    method: 'PATCH',
    path: '/policies/crossTenantAccessPolicy',
    tags: ['policies.crossTenantAccessPolicy'],
    summary: 'Update crossTenantAccessPolicy',
    description: 'Update the properties of a cross-tenant access policy.',
  })
  .input(MicrosoftGraphCrossTenantAccessPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesCrossTenantAccessPolicyDefault = os
  .route({
    method: 'GET',
    path: '/policies/crossTenantAccessPolicy/default',
    tags: ['policies.crossTenantAccessPolicy'],
    summary: 'Get crossTenantAccessPolicyConfigurationDefault',
    description:
      'Read the default configuration of a cross-tenant access policy. This default configuration may be the service default assigned by Azure AD (**isServiceDefault** is `true`) or may be customized in your tenant (**isServiceDefault** is `false`).',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'b2bCollaborationInbound' | 'b2bCollaborationOutbound' | 'b2bDirectConnectInbound' | 'b2bDirectConnectOutbound' | 'inboundTrust' | 'isServiceDefault'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesCrossTenantAccessPolicyDefault = os
  .route({
    method: 'DELETE',
    path: '/policies/crossTenantAccessPolicy/default',
    tags: ['policies.crossTenantAccessPolicy'],
    summary: 'Delete navigation property default for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesCrossTenantAccessPolicyDefault = os
  .route({
    method: 'PATCH',
    path: '/policies/crossTenantAccessPolicy/default',
    tags: ['policies.crossTenantAccessPolicy'],
    summary: 'Update crossTenantAccessPolicyConfigurationDefault',
    description: 'Update the default configuration of a cross-tenant access policy.',
  })
  .input(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesCrossTenantAccessPolicyDefaultMicrosoftGraphResetToSystemDefault = os
  .route({
    method: 'POST',
    path: '/policies/crossTenantAccessPolicy/default/microsoft.graph.resetToSystemDefault',
    tags: ['policies.Actions'],
    summary: 'Invoke action resetToSystemDefault',
    description:
      'Reset any changes made to the default configuration in a cross-tenant access policy back to the system default.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesCrossTenantAccessPolicyPartners = os
  .route({
    method: 'GET',
    path: '/policies/crossTenantAccessPolicy/partners',
    tags: ['policies.crossTenantAccessPolicy'],
    summary: 'List partners',
    description: 'Get a list of all partner configurations within a cross-tenant access policy.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'b2bCollaborationInbound' | 'b2bCollaborationInbound desc' | 'b2bCollaborationOutbound' | 'b2bCollaborationOutbound desc' | 'b2bDirectConnectInbound' | 'b2bDirectConnectInbound desc' | 'b2bDirectConnectOutbound' | 'b2bDirectConnectOutbound desc' | 'inboundTrust' | 'inboundTrust desc' | 'isServiceProvider' | 'isServiceProvider desc' | 'tenantId' | 'tenantId desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'b2bCollaborationInbound' | 'b2bCollaborationOutbound' | 'b2bDirectConnectInbound' | 'b2bDirectConnectOutbound' | 'inboundTrust' | 'isServiceProvider' | 'tenantId'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesCrossTenantAccessPolicyPartners = os
  .route({
    method: 'POST',
    path: '/policies/crossTenantAccessPolicy/partners',
    tags: ['policies.crossTenantAccessPolicy'],
    summary: 'Create crossTenantAccessPolicyConfigurationPartner',
    description: 'Create a new partner configuration in a cross-tenant access policy.',
    successStatus: 201,
  })
  .input(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesCrossTenantAccessPolicyPartnersCount = os
  .route({
    method: 'GET',
    path: '/policies/crossTenantAccessPolicy/partners/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId =
  os
    .route({
      method: 'GET',
      path: '/policies/crossTenantAccessPolicy/partners/{crossTenantAccessPolicyConfigurationPartner-tenantId}',
      tags: ['policies.crossTenantAccessPolicy'],
      summary: 'Get partners from policies',
      description:
        'Defines partner-specific configurations for external Azure Active Directory organizations.',
    })
    .input(
      type({
        'crossTenantAccessPolicyConfigurationPartner-tenantId': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'b2bCollaborationInbound' | 'b2bCollaborationOutbound' | 'b2bDirectConnectInbound' | 'b2bDirectConnectOutbound' | 'inboundTrust' | 'isServiceProvider' | 'tenantId'",
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId =
  os
    .route({
      method: 'DELETE',
      path: '/policies/crossTenantAccessPolicy/partners/{crossTenantAccessPolicyConfigurationPartner-tenantId}',
      tags: ['policies.crossTenantAccessPolicy'],
      summary: 'Delete navigation property partners for policies',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ 'crossTenantAccessPolicyConfigurationPartner-tenantId': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId =
  os
    .route({
      method: 'PATCH',
      path: '/policies/crossTenantAccessPolicy/partners/{crossTenantAccessPolicyConfigurationPartner-tenantId}',
      tags: ['policies.crossTenantAccessPolicy'],
      summary: 'Update the navigation property partners in policies',
    })
    .input(
      type({
        'crossTenantAccessPolicyConfigurationPartner-tenantId': type('string'),
        '@odata.type': type('string'),
        'b2bCollaborationInbound?': type(MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema)
          .or(type(type({})).or('null'))
          .describe(
            'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure AD B2B collaboration.',
          ),
        'b2bCollaborationOutbound?': type(MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema)
          .or(type(type({})).or('null'))
          .describe(
            'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B collaboration.',
          ),
        'b2bDirectConnectInbound?': type(MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema)
          .or(type(type({})).or('null'))
          .describe(
            'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure B2B direct connect.',
          ),
        'b2bDirectConnectOutbound?': type(MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema)
          .or(type(type({})).or('null'))
          .describe(
            'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B direct connect.',
          ),
        'inboundTrust?': type(MicrosoftGraphCrossTenantAccessPolicyInboundTrustSchema)
          .or(type(type({})).or('null'))
          .describe(
            'Determines the partner-specific configuration for trusting other Conditional Access claims from external Azure AD organizations.',
          ),
        'isServiceProvider?': type('boolean | null').describe(
          'Identifies whether the partner-specific configuration is a Cloud Service Provider for your organization.',
        ),
        'tenantId?': type('string').describe(
          'The tenant identifier for the partner Azure AD organization. Read-only. Key.',
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesFeatureRolloutPolicies = os
  .route({
    method: 'GET',
    path: '/policies/featureRolloutPolicies',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'List featureRolloutPolicies',
    description: 'Retrieve a list of featureRolloutPolicy objects.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'feature' | 'feature desc' | 'isAppliedToOrganization' | 'isAppliedToOrganization desc' | 'isEnabled' | 'isEnabled desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'description' | 'displayName' | 'feature' | 'isAppliedToOrganization' | 'isEnabled' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesFeatureRolloutPolicies = os
  .route({
    method: 'POST',
    path: '/policies/featureRolloutPolicies',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'Create featureRolloutPolicy',
    description: 'Create a new featureRolloutPolicy object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphFeatureRolloutPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesFeatureRolloutPoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/featureRolloutPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId = os
  .route({
    method: 'GET',
    path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'Get featureRolloutPolicies from policies',
    description: 'The feature rollout policy associated with a directory object.',
  })
  .input(
    type({
      'featureRolloutPolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'description' | 'displayName' | 'feature' | 'isAppliedToOrganization' | 'isEnabled' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'Delete navigation property featureRolloutPolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'featureRolloutPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'Update the navigation property featureRolloutPolicies in policies',
  })
  .input(type({ 'featureRolloutPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo = os
  .route({
    method: 'GET',
    path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'Get appliesTo from policies',
    description: 'Nullable. Specifies a list of directoryObjects that feature is enabled for.',
  })
  .input(
    type({
      'featureRolloutPolicy-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo = os
  .route({
    method: 'POST',
    path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'Create new navigation property to appliesTo for policies',
    successStatus: 201,
  })
  .input(type({ 'featureRolloutPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToCount = os
  .route({
    method: 'GET',
    path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'featureRolloutPolicy-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef = os
  .route({
    method: 'GET',
    path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/$ref',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'Get ref of appliesTo from policies',
    description: 'Nullable. Specifies a list of directoryObjects that feature is enabled for.',
  })
  .input(
    type({
      'featureRolloutPolicy-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef = os
  .route({
    method: 'POST',
    path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/$ref',
    tags: ['policies.featureRolloutPolicy'],
    summary: 'Create new navigation property ref to appliesTo for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'featureRolloutPolicy-id': type('string'), '@odata.id?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetAvailableExtensionProperties =
  os
    .route({
      method: 'POST',
      path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/microsoft.graph.getAvailableExtensionProperties',
      tags: ['policies.Actions'],
      summary: 'Invoke action getAvailableExtensionProperties',
      description:
        'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
      successStatus: 201,
    })
    .input(
      type({
        'featureRolloutPolicy-id': type('string'),
        'isSyncedFromOnPremises?': type('boolean | null'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetByIds =
  os
    .route({
      method: 'POST',
      path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/microsoft.graph.getByIds',
      tags: ['policies.Actions'],
      summary: 'Invoke action getByIds',
      description:
        'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
      successStatus: 201,
    })
    .input(
      type({
        'featureRolloutPolicy-id': type('string'),
        'ids?': type('string[]'),
        'types?': type('string | null').array(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphValidateProperties =
  os
    .route({
      method: 'POST',
      path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/microsoft.graph.validateProperties',
      tags: ['policies.Actions'],
      summary: 'Invoke action validateProperties',
      description:
        "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'featureRolloutPolicy-id': type('string'),
        'displayName?': type('string | null'),
        'entityType?': type('string | null'),
        'mailNickname?': type('string | null'),
        'onBehalfOfUserId?': type(
          type('string.uuid').and(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
          ),
        ).or('null'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToDirectoryObjectIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/{directoryObject-id}/$ref',
      tags: ['policies.featureRolloutPolicy'],
      summary: 'Delete ref of navigation property appliesTo for policies',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'featureRolloutPolicy-id': type('string'),
        'directoryObject-id': type('string'),
        '@id?': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesHomeRealmDiscoveryPolicies = os
  .route({
    method: 'GET',
    path: '/policies/homeRealmDiscoveryPolicies',
    tags: ['policies.homeRealmDiscoveryPolicy'],
    summary: 'List homeRealmDiscoveryPolicies',
    description: 'Get a list of homeRealmDiscoveryPolicy objects.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesHomeRealmDiscoveryPolicies = os
  .route({
    method: 'POST',
    path: '/policies/homeRealmDiscoveryPolicies',
    tags: ['policies.homeRealmDiscoveryPolicy'],
    summary: 'Create homeRealmDiscoveryPolicy',
    description: 'Create a new homeRealmDiscoveryPolicy object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesHomeRealmDiscoveryPoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/homeRealmDiscoveryPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId = os
  .route({
    method: 'GET',
    path: '/policies/homeRealmDiscoveryPolicies/{homeRealmDiscoveryPolicy-id}',
    tags: ['policies.homeRealmDiscoveryPolicy'],
    summary: 'Get homeRealmDiscoveryPolicies from policies',
    description: 'The policy to control Azure AD authentication behavior for federated users.',
  })
  .input(
    type({
      'homeRealmDiscoveryPolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/homeRealmDiscoveryPolicies/{homeRealmDiscoveryPolicy-id}',
    tags: ['policies.homeRealmDiscoveryPolicy'],
    summary: 'Delete navigation property homeRealmDiscoveryPolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'homeRealmDiscoveryPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/homeRealmDiscoveryPolicies/{homeRealmDiscoveryPolicy-id}',
    tags: ['policies.homeRealmDiscoveryPolicy'],
    summary: 'Update the navigation property homeRealmDiscoveryPolicies in policies',
  })
  .input(type({ 'homeRealmDiscoveryPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesIdentitySecurityDefaultsEnforcementPolicy = os
  .route({
    method: 'GET',
    path: '/policies/identitySecurityDefaultsEnforcementPolicy',
    tags: ['policies.identitySecurityDefaultsEnforcementPolicy'],
    summary: 'Get identitySecurityDefaultsEnforcementPolicy',
    description: 'Retrieve the properties of an identitySecurityDefaultsEnforcementPolicy object.',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'deletedDateTime' | 'description' | 'displayName' | 'isEnabled'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesIdentitySecurityDefaultsEnforcementPolicy = os
  .route({
    method: 'DELETE',
    path: '/policies/identitySecurityDefaultsEnforcementPolicy',
    tags: ['policies.identitySecurityDefaultsEnforcementPolicy'],
    summary: 'Delete navigation property identitySecurityDefaultsEnforcementPolicy for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesIdentitySecurityDefaultsEnforcementPolicy = os
  .route({
    method: 'PATCH',
    path: '/policies/identitySecurityDefaultsEnforcementPolicy',
    tags: ['policies.identitySecurityDefaultsEnforcementPolicy'],
    summary: 'Update identitySecurityDefaultsEnforcementPolicy',
    description: 'Update the properties of an identitySecurityDefaultsEnforcementPolicy object.',
  })
  .input(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPolicies = os
  .route({
    method: 'GET',
    path: '/policies/permissionGrantPolicies',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'List permissionGrantPolicies',
    description: 'Retrieve the list of permissionGrantPolicy objects.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'deletedDateTime' | 'description' | 'displayName' | 'excludes' | 'includes'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'excludes' | 'includes'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesPermissionGrantPolicies = os
  .route({
    method: 'POST',
    path: '/policies/permissionGrantPolicies',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'Create permissionGrantPolicy',
    description:
      'Creates a permissionGrantPolicy. A permission grant policy is used to describe the conditions under which permissions can be granted (for example, during application consent). After creating the permission grant policy, you can add include condition sets to add matching rules, and add exclude condition sets to add exclusion rules.',
    successStatus: 201,
  })
  .input(MicrosoftGraphPermissionGrantPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/permissionGrantPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPoliciesPermissionGrantPolicyId = os
  .route({
    method: 'GET',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'Get permissionGrantPolicies from policies',
    description: 'The policy that specifies the conditions under which consent can be granted.',
  })
  .input(
    type({
      'permissionGrantPolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'deletedDateTime' | 'description' | 'displayName' | 'excludes' | 'includes'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'excludes' | 'includes'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'Delete navigation property permissionGrantPolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'permissionGrantPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'Update the navigation property permissionGrantPolicies in policies',
  })
  .input(type({ 'permissionGrantPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes = os
  .route({
    method: 'GET',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/excludes',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'List excludes collection of permissionGrantPolicy',
    description: 'Retrieve the condition sets which are *excluded* in a permissionGrantPolicy.',
  })
  .input(
    type({
      'permissionGrantPolicy-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'clientApplicationIds' | 'clientApplicationPublisherIds' | 'clientApplicationsFromVerifiedPublisherOnly' | 'clientApplicationTenantIds' | 'permissionClassification' | 'permissions' | 'permissionType' | 'resourceApplication'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes = os
  .route({
    method: 'POST',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/excludes',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'Create permissionGrantConditionSet in excludes collection of permissionGrantPolicy',
    description:
      'Add conditions under which a permission grant event is *excluded* in a permission grant policy. You do this by adding a permissionGrantConditionSet to the **excludes** collection of a  permissionGrantPolicy.',
    successStatus: 201,
  })
  .input(type({ 'permissionGrantPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesCount = os
  .route({
    method: 'GET',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/excludes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'permissionGrantPolicy-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId =
  os
    .route({
      method: 'GET',
      path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/excludes/{permissionGrantConditionSet-id}',
      tags: ['policies.permissionGrantPolicy'],
      summary: 'Get excludes from policies',
      description:
        'Condition sets which are excluded in this permission grant policy. Automatically expanded on GET.',
    })
    .input(
      type({
        'permissionGrantPolicy-id': type('string'),
        'permissionGrantConditionSet-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | 'clientApplicationIds' | 'clientApplicationPublisherIds' | 'clientApplicationsFromVerifiedPublisherOnly' | 'clientApplicationTenantIds' | 'permissionClassification' | 'permissions' | 'permissionType' | 'resourceApplication'",
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId =
  os
    .route({
      method: 'DELETE',
      path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/excludes/{permissionGrantConditionSet-id}',
      tags: ['policies.permissionGrantPolicy'],
      summary: 'Delete navigation property excludes for policies',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'permissionGrantPolicy-id': type('string'),
        'permissionGrantConditionSet-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId =
  os
    .route({
      method: 'PATCH',
      path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/excludes/{permissionGrantConditionSet-id}',
      tags: ['policies.permissionGrantPolicy'],
      summary: 'Update the navigation property excludes in policies',
    })
    .input(
      type({
        'permissionGrantPolicy-id': type('string'),
        'permissionGrantConditionSet-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes = os
  .route({
    method: 'GET',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/includes',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'List includes collection of permissionGrantPolicy',
    description: 'Retrieve the condition sets which are *included* in a permissionGrantPolicy.',
  })
  .input(
    type({
      'permissionGrantPolicy-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'clientApplicationIds' | 'clientApplicationPublisherIds' | 'clientApplicationsFromVerifiedPublisherOnly' | 'clientApplicationTenantIds' | 'permissionClassification' | 'permissions' | 'permissionType' | 'resourceApplication'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes = os
  .route({
    method: 'POST',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/includes',
    tags: ['policies.permissionGrantPolicy'],
    summary: 'Create permissionGrantConditionSet in includes collection of permissionGrantPolicy',
    description:
      'Add conditions under which a permission grant event is *included* in a permission grant policy. You do this by adding a permissionGrantConditionSet to the **includes** collection of a  permissionGrantPolicy.',
    successStatus: 201,
  })
  .input(type({ 'permissionGrantPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesCount = os
  .route({
    method: 'GET',
    path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/includes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'permissionGrantPolicy-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId =
  os
    .route({
      method: 'GET',
      path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/includes/{permissionGrantConditionSet-id}',
      tags: ['policies.permissionGrantPolicy'],
      summary: 'Get includes from policies',
      description:
        'Condition sets which are included in this permission grant policy. Automatically expanded on GET.',
    })
    .input(
      type({
        'permissionGrantPolicy-id': type('string'),
        'permissionGrantConditionSet-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | 'clientApplicationIds' | 'clientApplicationPublisherIds' | 'clientApplicationsFromVerifiedPublisherOnly' | 'clientApplicationTenantIds' | 'permissionClassification' | 'permissions' | 'permissionType' | 'resourceApplication'",
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId =
  os
    .route({
      method: 'DELETE',
      path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/includes/{permissionGrantConditionSet-id}',
      tags: ['policies.permissionGrantPolicy'],
      summary: 'Delete navigation property includes for policies',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'permissionGrantPolicy-id': type('string'),
        'permissionGrantConditionSet-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId =
  os
    .route({
      method: 'PATCH',
      path: '/policies/permissionGrantPolicies/{permissionGrantPolicy-id}/includes/{permissionGrantConditionSet-id}',
      tags: ['policies.permissionGrantPolicy'],
      summary: 'Update the navigation property includes in policies',
    })
    .input(
      type({
        'permissionGrantPolicy-id': type('string'),
        'permissionGrantConditionSet-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPolicies = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicies',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'List roleManagementPolicies',
    description: 'Get role management policies and their details.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'scopeId' | 'scopeId desc' | 'scopeType' | 'scopeType desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'description' | 'displayName' | 'isOrganizationDefault' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'scopeId' | 'scopeType' | 'effectiveRules' | 'rules'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'effectiveRules' | 'rules'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesRoleManagementPolicies = os
  .route({
    method: 'POST',
    path: '/policies/roleManagementPolicies',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'Create new navigation property to roleManagementPolicies for policies',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleManagementPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'Get roleManagementPolicies from policies',
    description: 'Specifies the various policies associated with scopes and roles.',
  })
  .input(
    type({
      'unifiedRoleManagementPolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'description' | 'displayName' | 'isOrganizationDefault' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'scopeId' | 'scopeType' | 'effectiveRules' | 'rules'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'effectiveRules' | 'rules'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'Delete navigation property roleManagementPolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'unifiedRoleManagementPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'Update the navigation property roleManagementPolicies in policies',
  })
  .input(type({ 'unifiedRoleManagementPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/effectiveRules',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'Get effectiveRules from policies',
    description:
      'The list of effective rules like approval rules and expiration rules evaluated based on inherited referenced rules. For example, if there is a tenant-wide policy to enforce enabling an approval rule, the effective rule will be to enable approval even if the policy has a rule to disable approval. Supports $expand.',
  })
  .input(
    type({
      'unifiedRoleManagementPolicy-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc' | 'target' | 'target desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules = os
  .route({
    method: 'POST',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/effectiveRules',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'Create new navigation property to effectiveRules for policies',
    successStatus: 201,
  })
  .input(type({ 'unifiedRoleManagementPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesCount = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/effectiveRules/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'unifiedRoleManagementPolicy-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId =
  os
    .route({
      method: 'GET',
      path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/effectiveRules/{unifiedRoleManagementPolicyRule-id}',
      tags: ['policies.unifiedRoleManagementPolicy'],
      summary: 'Get effectiveRules from policies',
      description:
        'The list of effective rules like approval rules and expiration rules evaluated based on inherited referenced rules. For example, if there is a tenant-wide policy to enforce enabling an approval rule, the effective rule will be to enable approval even if the policy has a rule to disable approval. Supports $expand.',
    })
    .input(
      type({
        'unifiedRoleManagementPolicy-id': type('string'),
        'unifiedRoleManagementPolicyRule-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'target'")
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId =
  os
    .route({
      method: 'DELETE',
      path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/effectiveRules/{unifiedRoleManagementPolicyRule-id}',
      tags: ['policies.unifiedRoleManagementPolicy'],
      summary: 'Delete navigation property effectiveRules for policies',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'unifiedRoleManagementPolicy-id': type('string'),
        'unifiedRoleManagementPolicyRule-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId =
  os
    .route({
      method: 'PATCH',
      path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/effectiveRules/{unifiedRoleManagementPolicyRule-id}',
      tags: ['policies.unifiedRoleManagementPolicy'],
      summary: 'Update the navigation property effectiveRules in policies',
    })
    .input(
      type({
        'unifiedRoleManagementPolicy-id': type('string'),
        'unifiedRoleManagementPolicyRule-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/rules',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'List rules (for a role management policy)',
    description:
      'Get the rules or settings defined for a role management policy. The rules are a collection of following types that are derived from the unifiedRoleManagementPolicyRule object:\n+ unifiedRoleManagementPolicyApprovalRule\n+ unifiedRoleManagementPolicyAuthenticationContextRule\n+ unifiedRoleManagementPolicyEnablementRule\n+ unifiedRoleManagementPolicyExpirationRule\n+ unifiedRoleManagementPolicyNotificationRule',
  })
  .input(
    type({
      'unifiedRoleManagementPolicy-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc' | 'target' | 'target desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules = os
  .route({
    method: 'POST',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/rules',
    tags: ['policies.unifiedRoleManagementPolicy'],
    summary: 'Create new navigation property to rules for policies',
    successStatus: 201,
  })
  .input(type({ 'unifiedRoleManagementPolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesCount = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/rules/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'unifiedRoleManagementPolicy-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId =
  os
    .route({
      method: 'GET',
      path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/rules/{unifiedRoleManagementPolicyRule-id}',
      tags: ['policies.unifiedRoleManagementPolicy'],
      summary: 'Get rules from policies',
      description:
        'The collection of rules like approval rules and expiration rules. Supports $expand.',
    })
    .input(
      type({
        'unifiedRoleManagementPolicy-id': type('string'),
        'unifiedRoleManagementPolicyRule-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'target'")
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId =
  os
    .route({
      method: 'DELETE',
      path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/rules/{unifiedRoleManagementPolicyRule-id}',
      tags: ['policies.unifiedRoleManagementPolicy'],
      summary: 'Delete navigation property rules for policies',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'unifiedRoleManagementPolicy-id': type('string'),
        'unifiedRoleManagementPolicyRule-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId =
  os
    .route({
      method: 'PATCH',
      path: '/policies/roleManagementPolicies/{unifiedRoleManagementPolicy-id}/rules/{unifiedRoleManagementPolicyRule-id}',
      tags: ['policies.unifiedRoleManagementPolicy'],
      summary: 'Update the navigation property rules in policies',
    })
    .input(
      type({
        'unifiedRoleManagementPolicy-id': type('string'),
        'unifiedRoleManagementPolicyRule-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPolicyAssignments = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicyAssignments',
    tags: ['policies.unifiedRoleManagementPolicyAssignment'],
    summary: 'List roleManagementPolicyAssignments',
    description:
      'Get the details of all role management policy assignments including the policies and rules associated with the Azure AD roles.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'policyId' | 'policyId desc' | 'roleDefinitionId' | 'roleDefinitionId desc' | 'scopeId' | 'scopeId desc' | 'scopeType' | 'scopeType desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'policyId' | 'roleDefinitionId' | 'scopeId' | 'scopeType' | 'policy'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'policy'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesRoleManagementPolicyAssignments = os
  .route({
    method: 'POST',
    path: '/policies/roleManagementPolicyAssignments',
    tags: ['policies.unifiedRoleManagementPolicyAssignment'],
    summary: 'Create new navigation property to roleManagementPolicyAssignments for policies',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPolicyAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicyAssignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId = os
  .route({
    method: 'GET',
    path: '/policies/roleManagementPolicyAssignments/{unifiedRoleManagementPolicyAssignment-id}',
    tags: ['policies.unifiedRoleManagementPolicyAssignment'],
    summary: 'Get roleManagementPolicyAssignments from policies',
    description: 'The assignment of a role management policy to a role definition object.',
  })
  .input(
    type({
      'unifiedRoleManagementPolicyAssignment-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'policyId' | 'roleDefinitionId' | 'scopeId' | 'scopeType' | 'policy'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'policy'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/policies/roleManagementPolicyAssignments/{unifiedRoleManagementPolicyAssignment-id}',
      tags: ['policies.unifiedRoleManagementPolicyAssignment'],
      summary: 'Delete navigation property roleManagementPolicyAssignments for policies',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ 'unifiedRoleManagementPolicyAssignment-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/policies/roleManagementPolicyAssignments/{unifiedRoleManagementPolicyAssignment-id}',
      tags: ['policies.unifiedRoleManagementPolicyAssignment'],
      summary: 'Update the navigation property roleManagementPolicyAssignments in policies',
    })
    .input(type({ 'unifiedRoleManagementPolicyAssignment-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentIdPolicy =
  os
    .route({
      method: 'GET',
      path: '/policies/roleManagementPolicyAssignments/{unifiedRoleManagementPolicyAssignment-id}/policy',
      tags: ['policies.unifiedRoleManagementPolicyAssignment'],
      summary: 'Get policy from policies',
      description:
        "The policy that's associated with a policy assignment. Supports $expand and a nested $expand of the rules and effectiveRules relationships for the policy.",
    })
    .input(
      type({
        'unifiedRoleManagementPolicyAssignment-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | 'description' | 'displayName' | 'isOrganizationDefault' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'scopeId' | 'scopeType' | 'effectiveRules' | 'rules'",
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*' | 'effectiveRules' | 'rules'")
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesTokenIssuancePolicies = os
  .route({
    method: 'GET',
    path: '/policies/tokenIssuancePolicies',
    tags: ['policies.tokenIssuancePolicy'],
    summary: 'List tokenIssuancePolicy',
    description: 'Get a list of tokenIssuancePolicy objects.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesTokenIssuancePolicies = os
  .route({
    method: 'POST',
    path: '/policies/tokenIssuancePolicies',
    tags: ['policies.tokenIssuancePolicy'],
    summary: 'Create tokenIssuancePolicy',
    description: 'Create a new tokenIssuancePolicy object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphTokenIssuancePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesTokenIssuancePoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/tokenIssuancePolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesTokenIssuancePoliciesTokenIssuancePolicyId = os
  .route({
    method: 'GET',
    path: '/policies/tokenIssuancePolicies/{tokenIssuancePolicy-id}',
    tags: ['policies.tokenIssuancePolicy'],
    summary: 'Get tokenIssuancePolicies from policies',
    description: 'The policy that specifies the characteristics of SAML tokens issued by Azure AD.',
  })
  .input(
    type({
      'tokenIssuancePolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesTokenIssuancePoliciesTokenIssuancePolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/tokenIssuancePolicies/{tokenIssuancePolicy-id}',
    tags: ['policies.tokenIssuancePolicy'],
    summary: 'Delete navigation property tokenIssuancePolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'tokenIssuancePolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesTokenIssuancePoliciesTokenIssuancePolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/tokenIssuancePolicies/{tokenIssuancePolicy-id}',
    tags: ['policies.tokenIssuancePolicy'],
    summary: 'Update the navigation property tokenIssuancePolicies in policies',
  })
  .input(type({ 'tokenIssuancePolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesTokenLifetimePolicies = os
  .route({
    method: 'GET',
    path: '/policies/tokenLifetimePolicies',
    tags: ['policies.tokenLifetimePolicy'],
    summary: 'List tokenLifetimePolicies',
    description: 'Get a list of tokenLifetimePolicy objects.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesTokenLifetimePolicies = os
  .route({
    method: 'POST',
    path: '/policies/tokenLifetimePolicies',
    tags: ['policies.tokenLifetimePolicy'],
    summary: 'Create tokenLifetimePolicy',
    description: 'Create a new tokenLifetimePolicy object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphTokenLifetimePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesTokenLifetimePoliciesCount = os
  .route({
    method: 'GET',
    path: '/policies/tokenLifetimePolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesTokenLifetimePoliciesTokenLifetimePolicyId = os
  .route({
    method: 'GET',
    path: '/policies/tokenLifetimePolicies/{tokenLifetimePolicy-id}',
    tags: ['policies.tokenLifetimePolicy'],
    summary: 'Get tokenLifetimePolicies from policies',
    description:
      'The policy that controls the lifetime of a JWT access token, an ID token, or a SAML 1.1/2.0 token issued by Azure AD.',
  })
  .input(
    type({
      'tokenLifetimePolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'appliesTo'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesTokenLifetimePoliciesTokenLifetimePolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/tokenLifetimePolicies/{tokenLifetimePolicy-id}',
    tags: ['policies.tokenLifetimePolicy'],
    summary: 'Delete navigation property tokenLifetimePolicies for policies',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'tokenLifetimePolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesTokenLifetimePoliciesTokenLifetimePolicyId = os
  .route({
    method: 'PATCH',
    path: '/policies/tokenLifetimePolicies/{tokenLifetimePolicy-id}',
    tags: ['policies.tokenLifetimePolicy'],
    summary: 'Update the navigation property tokenLifetimePolicies in policies',
  })
  .input(type({ 'tokenLifetimePolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
