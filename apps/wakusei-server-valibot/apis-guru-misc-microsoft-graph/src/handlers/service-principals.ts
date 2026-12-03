import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphKeyCredentialSchema,
  MicrosoftGraphPasswordCredentialSchema,
  MicrosoftGraphServicePrincipalSchema,
} from '../components'

export const getServicePrincipals = os
  .route({
    method: 'GET',
    path: '/servicePrincipals',
    tags: ['servicePrincipals.servicePrincipal'],
    summary: 'List servicePrincipals',
    description: 'Retrieve a list of servicePrincipal objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipals = os
  .route({
    method: 'POST',
    path: '/servicePrincipals',
    tags: ['servicePrincipals.servicePrincipal'],
    summary: 'Create servicePrincipal',
    description: 'Create a new servicePrincipal object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphServicePrincipalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/microsoft.graph.delta()',
    tags: ['servicePrincipals.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/microsoft.graph.getAvailableExtensionProperties',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(v.object({ isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/microsoft.graph.getByIds',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action getByIds',
    description:
      'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
    successStatus: 201,
  })
  .input(v.partial(v.object({ ids: v.array(v.string()), types: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/microsoft.graph.validateProperties',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action validateProperties',
    description:
      "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}',
    tags: ['servicePrincipals.servicePrincipal'],
    summary: 'Get servicePrincipal',
    description: 'Retrieve the properties and relationships of a servicePrincipal object.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalId = os
  .route({
    method: 'DELETE',
    path: '/servicePrincipals/{servicePrincipal-id}',
    tags: ['servicePrincipals.servicePrincipal'],
    summary: 'Delete servicePrincipal',
    description: 'Delete a servicePrincipal object.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'servicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServicePrincipalsServicePrincipalId = os
  .route({
    method: 'PATCH',
    path: '/servicePrincipals/{servicePrincipal-id}',
    tags: ['servicePrincipals.servicePrincipal'],
    summary: 'Update entity in servicePrincipals',
  })
  .input(v.object({ 'servicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdAppRoleAssignedTo = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignedTo',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'List appRoleAssignments granted for a service principal',
    description:
      'Retrieve a list of appRoleAssignment that users, groups, or client service principals have been granted for the given resource service principal. For example, if the resource service principal is the service principal for the Microsoft Graph API, this will return all service principals that have been granted any app-only permissions to Microsoft Graph. If the resource service principal is an application that has app roles granted to users and groups, this will return all the users and groups assigned app roles for this application.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdAppRoleAssignedTo = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignedTo',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Grant an appRoleAssignment for a service principal',
    description:
      'Assign an app role for a resource service principal, to a user, group, or client service principal. App roles that are assigned to service principals are also known as application permissions. Application permissions can be granted directly with app role assignments, or through a consent experience. To grant an app role assignment, you need three identifiers:',
    successStatus: 201,
  })
  .input(v.object({ 'servicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdAppRoleAssignedToCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignedTo/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignedTo/{appRoleAssignment-id}',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Get appRoleAssignedTo from servicePrincipals',
    description:
      'App role assignments for this app or service, granted to users, groups, and other service principals. Supports $expand.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'appRoleAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignedTo/{appRoleAssignment-id}',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Delete navigation property appRoleAssignedTo for servicePrincipals',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), 'appRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignedTo/{appRoleAssignment-id}',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Update the navigation property appRoleAssignedTo in servicePrincipals',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), 'appRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdAppRoleAssignments = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignments',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Get appRoleAssignments from servicePrincipals',
    description:
      'App role assignment for another app or service, granted to this service principal. Supports $expand.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdAppRoleAssignments = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignments',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Grant an appRoleAssignment to a service principal',
    description:
      'Assign an app role to a client service principal. App roles that are assigned to service principals are also known as application permissions. Application permissions can be granted directly with app role assignments, or through a consent experience. To grant an app role assignment to a client service principal, you need three identifiers:',
    successStatus: 201,
  })
  .input(v.object({ 'servicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdAppRoleAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignments/{appRoleAssignment-id}',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Get appRoleAssignments from servicePrincipals',
    description:
      'App role assignment for another app or service, granted to this service principal. Supports $expand.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'appRoleAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignments/{appRoleAssignment-id}',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Delete navigation property appRoleAssignments for servicePrincipals',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), 'appRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/servicePrincipals/{servicePrincipal-id}/appRoleAssignments/{appRoleAssignment-id}',
    tags: ['servicePrincipals.appRoleAssignment'],
    summary: 'Update the navigation property appRoleAssignments in servicePrincipals',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), 'appRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdClaimsMappingPolicies = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/claimsMappingPolicies',
    tags: ['servicePrincipals.claimsMappingPolicy'],
    summary: 'List assigned claimsMappingPolicy',
    description: 'List the claimsMappingPolicy objects that are assigned to a servicePrincipal.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appliesTo'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/claimsMappingPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/claimsMappingPolicies/$ref',
    tags: ['servicePrincipals.claimsMappingPolicy'],
    summary: 'List assigned claimsMappingPolicy',
    description: 'List the claimsMappingPolicy objects that are assigned to a servicePrincipal.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/claimsMappingPolicies/$ref',
    tags: ['servicePrincipals.claimsMappingPolicy'],
    summary: 'Create new navigation property ref to claimsMappingPolicies for servicePrincipals',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalIdClaimsMappingPoliciesClaimsMappingPolicyIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/servicePrincipals/{servicePrincipal-id}/claimsMappingPolicies/{claimsMappingPolicy-id}/$ref',
      tags: ['servicePrincipals.claimsMappingPolicy'],
      summary: 'Delete ref of navigation property claimsMappingPolicies for servicePrincipals',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'claimsMappingPolicy-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdCreatedObjects = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/createdObjects',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get createdObjects from servicePrincipals',
    description: 'Directory objects created by this service principal. Read-only. Nullable.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdCreatedObjectsCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/createdObjects/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/createdObjects/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipalCount =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/createdObjects/microsoft.graph.servicePrincipal/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/createdObjects/{directoryObject-id}',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get createdObjects from servicePrincipals',
    description: 'Directory objects created by this service principal. Read-only. Nullable.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'directoryObject-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/createdObjects/{directoryObject-id}/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/delegatedPermissionClassifications',
    tags: ['servicePrincipals.delegatedPermissionClassification'],
    summary: 'List delegatedPermissionClassifications collection of servicePrincipal',
    description:
      'Retrieve the list of delegatedPermissionClassification currently configured for the delegated permissions exposed by an API.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'classification', 'permissionId', 'permissionName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/delegatedPermissionClassifications',
    tags: ['servicePrincipals.delegatedPermissionClassification'],
    summary: 'Create delegatedPermissionClassification',
    description:
      'Classify a delegated permission by adding a delegatedPermissionClassification to the servicePrincipal representing the API.',
    successStatus: 201,
  })
  .input(v.object({ 'servicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/delegatedPermissionClassifications/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/delegatedPermissionClassifications/{delegatedPermissionClassification-id}',
      tags: ['servicePrincipals.delegatedPermissionClassification'],
      summary: 'Get delegatedPermissionClassifications from servicePrincipals',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'delegatedPermissionClassification-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'classification', 'permissionId', 'permissionName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId =
  os
    .route({
      method: 'DELETE',
      path: '/servicePrincipals/{servicePrincipal-id}/delegatedPermissionClassifications/{delegatedPermissionClassification-id}',
      tags: ['servicePrincipals.delegatedPermissionClassification'],
      summary:
        'Delete navigation property delegatedPermissionClassifications for servicePrincipals',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'delegatedPermissionClassification-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId =
  os
    .route({
      method: 'PATCH',
      path: '/servicePrincipals/{servicePrincipal-id}/delegatedPermissionClassifications/{delegatedPermissionClassification-id}',
      tags: ['servicePrincipals.delegatedPermissionClassification'],
      summary:
        'Update the navigation property delegatedPermissionClassifications in servicePrincipals',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'delegatedPermissionClassification-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdEndpoints = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/endpoints',
    tags: ['servicePrincipals.endpoint'],
    summary: 'Get endpoints from servicePrincipals',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdEndpoints = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/endpoints',
    tags: ['servicePrincipals.endpoint'],
    summary: 'Create new navigation property to endpoints for servicePrincipals',
    successStatus: 201,
  })
  .input(v.object({ 'servicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdEndpointsCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/endpoints/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdEndpointsEndpointId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/endpoints/{endpoint-id}',
    tags: ['servicePrincipals.endpoint'],
    summary: 'Get endpoints from servicePrincipals',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'endpoint-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalIdEndpointsEndpointId = os
  .route({
    method: 'DELETE',
    path: '/servicePrincipals/{servicePrincipal-id}/endpoints/{endpoint-id}',
    tags: ['servicePrincipals.endpoint'],
    summary: 'Delete navigation property endpoints for servicePrincipals',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), 'endpoint-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServicePrincipalsServicePrincipalIdEndpointsEndpointId = os
  .route({
    method: 'PATCH',
    path: '/servicePrincipals/{servicePrincipal-id}/endpoints/{endpoint-id}',
    tags: ['servicePrincipals.endpoint'],
    summary: 'Update the navigation property endpoints in servicePrincipals',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), 'endpoint-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdFederatedIdentityCredentials = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/federatedIdentityCredentials',
    tags: ['servicePrincipals.federatedIdentityCredential'],
    summary: 'Get federatedIdentityCredentials from servicePrincipals',
    description:
      'Federated identities for a specific type of service principal - managed identity. Supports $expand and $filter (/$count eq 0, /$count ne 0).',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'audiences', 'description', 'issuer', 'name', 'subject'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdFederatedIdentityCredentials = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/federatedIdentityCredentials',
    tags: ['servicePrincipals.federatedIdentityCredential'],
    summary: 'Create new navigation property to federatedIdentityCredentials for servicePrincipals',
    successStatus: 201,
  })
  .input(v.object({ 'servicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/federatedIdentityCredentials/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/federatedIdentityCredentials/{federatedIdentityCredential-id}',
      tags: ['servicePrincipals.federatedIdentityCredential'],
      summary: 'Get federatedIdentityCredentials from servicePrincipals',
      description:
        'Federated identities for a specific type of service principal - managed identity. Supports $expand and $filter (/$count eq 0, /$count ne 0).',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'federatedIdentityCredential-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'audiences', 'description', 'issuer', 'name', 'subject'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId =
  os
    .route({
      method: 'DELETE',
      path: '/servicePrincipals/{servicePrincipal-id}/federatedIdentityCredentials/{federatedIdentityCredential-id}',
      tags: ['servicePrincipals.federatedIdentityCredential'],
      summary: 'Delete navigation property federatedIdentityCredentials for servicePrincipals',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ 'servicePrincipal-id': v.string(), 'federatedIdentityCredential-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId =
  os
    .route({
      method: 'PATCH',
      path: '/servicePrincipals/{servicePrincipal-id}/federatedIdentityCredentials/{federatedIdentityCredential-id}',
      tags: ['servicePrincipals.federatedIdentityCredential'],
      summary: 'Update the navigation property federatedIdentityCredentials in servicePrincipals',
    })
    .input(
      v.object({ 'servicePrincipal-id': v.string(), 'federatedIdentityCredential-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPolicies = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/homeRealmDiscoveryPolicies',
    tags: ['servicePrincipals.homeRealmDiscoveryPolicy'],
    summary: 'List assigned homeRealmDiscoveryPolicy',
    description:
      'List the homeRealmDiscoveryPolicy objects that are assigned to a servicePrincipal.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appliesTo'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/homeRealmDiscoveryPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/homeRealmDiscoveryPolicies/$ref',
    tags: ['servicePrincipals.homeRealmDiscoveryPolicy'],
    summary: 'List assigned homeRealmDiscoveryPolicy',
    description:
      'List the homeRealmDiscoveryPolicy objects that are assigned to a servicePrincipal.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/homeRealmDiscoveryPolicies/$ref',
    tags: ['servicePrincipals.homeRealmDiscoveryPolicy'],
    summary:
      'Create new navigation property ref to homeRealmDiscoveryPolicies for servicePrincipals',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/servicePrincipals/{servicePrincipal-id}/homeRealmDiscoveryPolicies/{homeRealmDiscoveryPolicy-id}/$ref',
      tags: ['servicePrincipals.homeRealmDiscoveryPolicy'],
      summary: 'Delete ref of navigation property homeRealmDiscoveryPolicies for servicePrincipals',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'homeRealmDiscoveryPolicy-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOf = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get memberOf from servicePrincipals',
    description:
      'Roles that this service principal is a member of. HTTP Methods: GET Read-only. Nullable. Supports $expand.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary:
      'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplicationCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.application/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary:
      'Get the items of type microsoft.graph.device in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDeviceCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.device/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary:
      'Get the items of type microsoft.graph.orgContact in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContactCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.orgContact/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/{directoryObject-id}',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get memberOf from servicePrincipals',
    description:
      'Roles that this service principal is a member of. HTTP Methods: GET Read-only. Nullable. Supports $expand.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'directoryObject-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphApplication =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/memberOf/{directoryObject-id}/microsoft.graph.application',
      tags: ['directoryObject.application'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphDevice =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/memberOf/{directoryObject-id}/microsoft.graph.device',
      tags: ['directoryObject.device'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.device',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/{directoryObject-id}/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'directoryObject-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/memberOf/{directoryObject-id}/microsoft.graph.orgContact',
      tags: ['directoryObject.orgContact'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.orgContact',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/memberOf/{directoryObject-id}/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/memberOf/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'directoryObject-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphAddKey = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.addKey',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action addKey',
    description:
      'Adds a key credential to a servicePrincipal. This method along with removeKey can be used by a servicePrincipal to automate rolling its expiring keys. As part of the request validation for this method, a proof of possession of an existing key is verified before the action can be performed.  ServicePrincipals that don’t have any existing valid certificates (i.e.: no certificates have been added yet, or all certificates have expired), won’t be able to use this service action. Update servicePrincipal can be used to perform an update instead.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphAddPassword = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.addPassword',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action addPassword',
    description: 'Add a strong password or secret to a servicePrincipal object.',
    successStatus: 201,
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      passwordCredential: v.optional(
        v.union([MicrosoftGraphPasswordCredentialSchema, v.nullable(v.object({}))]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphAddTokenSigningCertificate = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.addTokenSigningCertificate',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action addTokenSigningCertificate',
    description:
      'Create a self-signed signing certificate and return a selfSignedCertificate object, which is the public part of the generated certificate.  The self-signed signing certificate is composed of the following objects, which are added to the servicePrincipal: \n+ The keyCredentials object with the following objects:\n    + A private key object with **usage** set to `Sign`.\n    + A public key object with **usage** set to `Verify`.\n+ The passwordCredentials object.  All the objects have the same value of **customKeyIdentifier**. The **passwordCredential** is used to open the PFX file (private key). It and the associated private key object have the same value of **keyId**. When set during creation through the **displayName** property, the subject of the certificate cannot be updated. The **startDateTime** is set to the same time the certificate is created using the action. The **endDateTime** can be up to three years after the certificate is created.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberGroups = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.checkMemberGroups',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action checkMemberGroups',
    description:
      'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
    successStatus: 201,
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), groupIds: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.checkMemberObjects',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), ids: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.getMemberGroups',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberObjects = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.getMemberObjects',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action getMemberObjects',
    description:
      'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
    successStatus: 201,
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphRemoveKey = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.removeKey',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action removeKey',
    description:
      'Remove a key credential from a servicePrincipal. This method along with addKey can be used by a servicePrincipal to automate rolling its expiring keys. As part of the request validation for this method, a proof of possession of an existing key is verified before the action can be performed.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      keyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      ),
      proof: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphRemovePassword = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.removePassword',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action removePassword',
    description: 'Remove a password from a servicePrincipal object.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      keyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/microsoft.graph.restore',
    tags: ['servicePrincipals.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(v.object({ 'servicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOauth2PermissionGrants = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/oauth2PermissionGrants',
    tags: ['servicePrincipals.oAuth2PermissionGrant'],
    summary: 'List oauth2PermissionGrants',
    description:
      'Retrieve a list of oAuth2PermissionGrant entities, representing delegated permissions granted to the service principal (representing the client application) to access an API on behalf of a user.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/oauth2PermissionGrants/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsOAuth2PermissionGrantId =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/oauth2PermissionGrants/{oAuth2PermissionGrant-id}',
      tags: ['servicePrincipals.oAuth2PermissionGrant'],
      summary: 'Get oauth2PermissionGrants from servicePrincipals',
      description:
        'Delegated permission grants authorizing this service principal to access an API on behalf of a signed-in user. Read-only. Nullable.',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'oAuth2PermissionGrant-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjects = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get ownedObjects from servicePrincipals',
    description:
      'Directory objects that are owned by this service principal. Read-only. Nullable. Supports $expand and $filter (/$count eq 0, /$count ne 0, /$count eq 1, /$count ne 1).',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignment = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.appRoleAssignment',
    tags: ['directoryObject.appRoleAssignment'],
    summary:
      'Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignmentCount =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.appRoleAssignment/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary:
      'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplicationCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.application/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpoint = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.endpoint',
    tags: ['directoryObject.endpoint'],
    summary:
      'Get the items of type microsoft.graph.endpoint in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpointCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.endpoint/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipalCount =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.servicePrincipal/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/{directoryObject-id}',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get ownedObjects from servicePrincipals',
    description:
      'Directory objects that are owned by this service principal. Read-only. Nullable. Supports $expand and $filter (/$count eq 0, /$count ne 0, /$count eq 1, /$count ne 1).',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'directoryObject-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphAppRoleAssignment =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/{directoryObject-id}/microsoft.graph.appRoleAssignment',
      tags: ['directoryObject.appRoleAssignment'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphApplication =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/{directoryObject-id}/microsoft.graph.application',
      tags: ['directoryObject.application'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphEndpoint =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/{directoryObject-id}/microsoft.graph.endpoint',
      tags: ['directoryObject.endpoint'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.endpoint',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphGroup =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/{directoryObject-id}/microsoft.graph.group',
      tags: ['directoryObject.group'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/ownedObjects/{directoryObject-id}/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwners = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get owners from servicePrincipals',
    description:
      'Directory objects that are owners of this servicePrincipal. The owners are a set of non-admin users or servicePrincipals who are allowed to modify this object. Read-only. Nullable.  Supports $expand and $filter (/$count eq 0, /$count ne 0, /$count eq 1, /$count ne 1).',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersRef = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/$ref',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get ref of owners from servicePrincipals',
    description:
      'Directory objects that are owners of this servicePrincipal. The owners are a set of non-admin users or servicePrincipals who are allowed to modify this object. Read-only. Nullable.  Supports $expand and $filter (/$count eq 0, /$count ne 0, /$count eq 1, /$count ne 1).',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicePrincipalsServicePrincipalIdOwnersRef = os
  .route({
    method: 'POST',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/$ref',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Create new navigation property ref to owners for servicePrincipals',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'servicePrincipal-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignment = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.appRoleAssignment',
    tags: ['directoryObject.appRoleAssignment'],
    summary:
      'Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignmentCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.appRoleAssignment/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpoint = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.endpoint',
    tags: ['directoryObject.endpoint'],
    summary:
      'Get the items of type microsoft.graph.endpoint in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpointCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.endpoint/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdRef = os
  .route({
    method: 'DELETE',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/{directoryObject-id}/$ref',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Delete ref of navigation property owners for servicePrincipals',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'directoryObject-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/owners/{directoryObject-id}/microsoft.graph.appRoleAssignment',
      tags: ['directoryObject.appRoleAssignment'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/owners/{directoryObject-id}/microsoft.graph.endpoint',
      tags: ['directoryObject.endpoint'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.endpoint',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/owners/{directoryObject-id}/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/owners/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'directoryObject-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTokenIssuancePolicies = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/tokenIssuancePolicies',
    tags: ['servicePrincipals.tokenIssuancePolicy'],
    summary: 'Get tokenIssuancePolicies from servicePrincipals',
    description: 'The tokenIssuancePolicies assigned to this service principal.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appliesTo'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/tokenIssuancePolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesTokenIssuancePolicyId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/tokenIssuancePolicies/{tokenIssuancePolicy-id}',
    tags: ['servicePrincipals.tokenIssuancePolicy'],
    summary: 'Get tokenIssuancePolicies from servicePrincipals',
    description: 'The tokenIssuancePolicies assigned to this service principal.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'tokenIssuancePolicy-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appliesTo'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTokenLifetimePolicies = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/tokenLifetimePolicies',
    tags: ['servicePrincipals.tokenLifetimePolicy'],
    summary: 'Get tokenLifetimePolicies from servicePrincipals',
    description: 'The tokenLifetimePolicies assigned to this service principal.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appliesTo'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/tokenLifetimePolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesTokenLifetimePolicyId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/tokenLifetimePolicies/{tokenLifetimePolicy-id}',
    tags: ['servicePrincipals.tokenLifetimePolicy'],
    summary: 'Get tokenLifetimePolicies from servicePrincipals',
    description: 'The tokenLifetimePolicies assigned to this service principal.',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'tokenLifetimePolicy-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appliesTo'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOf = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get transitiveMemberOf from servicePrincipals',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary:
      'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplicationCount =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.application/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary:
      'Get the items of type microsoft.graph.device in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDeviceCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.device/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary:
      'Get the items of type microsoft.graph.orgContact in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContactCount =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.orgContact/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.servicePrincipal/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/{directoryObject-id}',
    tags: ['servicePrincipals.directoryObject'],
    summary: 'Get transitiveMemberOf from servicePrincipals',
  })
  .input(
    v.object({
      'servicePrincipal-id': v.string(),
      'directoryObject-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deletedDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.application',
      tags: ['directoryObject.application'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.device',
      tags: ['directoryObject.device'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.device',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group',
      tags: ['directoryObject.group'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.orgContact',
      tags: ['directoryObject.orgContact'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.orgContact',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser =
  os
    .route({
      method: 'GET',
      path: '/servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.user',
      tags: ['directoryObject.user'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
    })
    .input(
      v.object({
        'servicePrincipal-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
