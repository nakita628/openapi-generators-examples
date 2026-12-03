import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphKeyCredentialSchema,
  MicrosoftGraphPasswordCredentialSchema,
} from '../components'

export const getApplications = os
  .route({
    method: 'GET',
    path: '/applications',
    tags: ['applications.application'],
    summary: 'List applications',
    description: 'Get the list of applications in this organization.',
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
              'createdOnBehalfOf',
              'extensionProperties',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplications = os
  .route({
    method: 'POST',
    path: '/applications',
    tags: ['applications.application'],
    summary: 'Create application',
    description: 'Create a new application object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsCount = os
  .route({ method: 'GET', path: '/applications/$count', summary: 'Get the number of the resource' })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/applications/microsoft.graph.delta()',
    tags: ['applications.Functions'],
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/applications/microsoft.graph.getAvailableExtensionProperties',
    tags: ['applications.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(v.object({ isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/applications/microsoft.graph.getByIds',
    tags: ['applications.Actions'],
    summary: 'Invoke action getByIds',
    description:
      'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
    successStatus: 201,
  })
  .input(v.partial(v.object({ ids: v.array(v.string()), types: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/applications/microsoft.graph.validateProperties',
    tags: ['applications.Actions'],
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

export const getApplicationsApplicationId = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}',
    tags: ['applications.application'],
    summary: 'Get application',
    description: 'Get the properties and relationships of an application object.',
  })
  .input(
    v.object({
      'application-id': v.string(),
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
              'createdOnBehalfOf',
              'extensionProperties',
              'federatedIdentityCredentials',
              'homeRealmDiscoveryPolicies',
              'owners',
              'tokenIssuancePolicies',
              'tokenLifetimePolicies',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationId = os
  .route({
    method: 'DELETE',
    path: '/applications/{application-id}',
    tags: ['applications.application'],
    summary: 'Delete application',
    description:
      'Delete an application object. When deleted, apps are moved to a temporary container and can be restored within 30 days. After that time, they are permanently deleted.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationId = os
  .route({
    method: 'PATCH',
    path: '/applications/{application-id}',
    tags: ['applications.application'],
    summary: 'Update application',
    description: 'Update the properties of an application object.',
  })
  .input(v.object({ 'application-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdCreatedOnBehalfOf = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/createdOnBehalfOf',
    tags: ['applications.directoryObject'],
    summary: 'Get createdOnBehalfOf from applications',
    description: 'Supports $filter (/$count eq 0, /$count ne 0). Read-only.',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdExtensionProperties = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/extensionProperties',
    tags: ['applications.extensionProperty'],
    summary: 'List extensionProperties (directory extensions)',
    description:
      'Retrieve the list of directory extension definitions, represented by extensionProperty objects on an application.',
  })
  .input(
    v.object({
      'application-id': v.string(),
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
              'appDisplayName',
              'dataType',
              'isSyncedFromOnPremises',
              'name',
              'targetObjects',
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

export const postApplicationsApplicationIdExtensionProperties = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/extensionProperties',
    tags: ['applications.extensionProperty'],
    summary: 'Create extensionProperty (directory extension)',
    description:
      'Create a new directory extension definition, represented by an extensionProperty object.',
    successStatus: 201,
  })
  .input(v.object({ 'application-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdExtensionPropertiesCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/extensionProperties/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdExtensionPropertiesExtensionPropertyId = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/extensionProperties/{extensionProperty-id}',
    tags: ['applications.extensionProperty'],
    summary: 'Get extensionProperties from applications',
    description: 'Read-only. Nullable. Supports $expand and $filter (/$count eq 0, /$count ne 0).',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'extensionProperty-id': v.string(),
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
              'appDisplayName',
              'dataType',
              'isSyncedFromOnPremises',
              'name',
              'targetObjects',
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

export const deleteApplicationsApplicationIdExtensionPropertiesExtensionPropertyId = os
  .route({
    method: 'DELETE',
    path: '/applications/{application-id}/extensionProperties/{extensionProperty-id}',
    tags: ['applications.extensionProperty'],
    summary: 'Delete navigation property extensionProperties for applications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'extensionProperty-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationIdExtensionPropertiesExtensionPropertyId = os
  .route({
    method: 'PATCH',
    path: '/applications/{application-id}/extensionProperties/{extensionProperty-id}',
    tags: ['applications.extensionProperty'],
    summary: 'Update the navigation property extensionProperties in applications',
  })
  .input(v.object({ 'application-id': v.string(), 'extensionProperty-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdFederatedIdentityCredentials = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/federatedIdentityCredentials',
    tags: ['applications.federatedIdentityCredential'],
    summary: 'List federatedIdentityCredentials',
    description: 'Get a list of the federatedIdentityCredential objects and their properties.',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const postApplicationsApplicationIdFederatedIdentityCredentials = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/federatedIdentityCredentials',
    tags: ['applications.federatedIdentityCredential'],
    summary: 'Create federatedIdentityCredential',
    description:
      'Create a new federatedIdentityCredential object for an application. By configuring a trust relationship between your Azure AD application registration and the identity provider for your compute platform, you can use tokens issued by that platform to authenticate with Microsoft identity platform and call APIs in the Microsoft ecosystem. Maximum of 20 objects can be added to an application.',
    successStatus: 201,
  })
  .input(v.object({ 'application-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdFederatedIdentityCredentialsCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/federatedIdentityCredentials/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId =
  os
    .route({
      method: 'GET',
      path: '/applications/{application-id}/federatedIdentityCredentials/{federatedIdentityCredential-id}',
      tags: ['applications.federatedIdentityCredential'],
      summary: 'Get federatedIdentityCredentials from applications',
      description:
        'Federated identities for applications. Supports $expand and $filter (startsWith, /$count eq 0, /$count ne 0).',
    })
    .input(
      v.object({
        'application-id': v.string(),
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

export const deleteApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId =
  os
    .route({
      method: 'DELETE',
      path: '/applications/{application-id}/federatedIdentityCredentials/{federatedIdentityCredential-id}',
      tags: ['applications.federatedIdentityCredential'],
      summary: 'Delete navigation property federatedIdentityCredentials for applications',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'application-id': v.string(), 'federatedIdentityCredential-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId =
  os
    .route({
      method: 'PATCH',
      path: '/applications/{application-id}/federatedIdentityCredentials/{federatedIdentityCredential-id}',
      tags: ['applications.federatedIdentityCredential'],
      summary: 'Update the navigation property federatedIdentityCredentials in applications',
    })
    .input(v.object({ 'application-id': v.string(), 'federatedIdentityCredential-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdHomeRealmDiscoveryPolicies = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/homeRealmDiscoveryPolicies',
    tags: ['applications.homeRealmDiscoveryPolicy'],
    summary: 'Get homeRealmDiscoveryPolicies from applications',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdHomeRealmDiscoveryPoliciesCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/homeRealmDiscoveryPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/homeRealmDiscoveryPolicies/{homeRealmDiscoveryPolicy-id}',
    tags: ['applications.homeRealmDiscoveryPolicy'],
    summary: 'Get homeRealmDiscoveryPolicies from applications',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'homeRealmDiscoveryPolicy-id': v.string(),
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

export const getApplicationsApplicationIdLogo = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/logo',
    tags: ['applications.application'],
    summary: 'Get logo for application from applications',
    description: 'The main logo for the application. Not nullable.',
  })
  .input(v.object({ 'application-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationsApplicationIdLogo = os
  .route({
    method: 'PUT',
    path: '/applications/{application-id}/logo',
    tags: ['applications.application'],
    summary: 'Update logo for application in applications',
    description: 'The main logo for the application. Not nullable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphAddKey = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.addKey',
    tags: ['applications.Actions'],
    summary: 'Invoke action addKey',
    description:
      'Add a key credential to an application. This method, along with removeKey can be used by an application to automate rolling its expiring keys. As part of the request validation for this method, a proof of possession of an existing key is verified before the action can be performed.  Applications that don’t have any existing valid certificates (no certificates have been added yet, or all certificates have expired), won’t be able to use this service action. You can use the Update application operation to perform an update instead.',
    successStatus: 201,
  })
  .input(
    v.object({
      'application-id': v.string(),
      keyCredential: v.optional(MicrosoftGraphKeyCredentialSchema),
      passwordCredential: v.optional(
        v.union([MicrosoftGraphPasswordCredentialSchema, v.nullable(v.object({}))]),
      ),
      proof: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphAddPassword = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.addPassword',
    tags: ['applications.Actions'],
    summary: 'Invoke action addPassword',
    description: 'Adds a strong password or secret to an application.',
    successStatus: 201,
  })
  .input(
    v.object({
      'application-id': v.string(),
      passwordCredential: v.optional(
        v.union([MicrosoftGraphPasswordCredentialSchema, v.nullable(v.object({}))]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphCheckMemberGroups = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.checkMemberGroups',
    tags: ['applications.Actions'],
    summary: 'Invoke action checkMemberGroups',
    description:
      'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
    successStatus: 201,
  })
  .input(v.object({ 'application-id': v.string(), groupIds: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.checkMemberObjects',
    tags: ['applications.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(v.object({ 'application-id': v.string(), ids: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.getMemberGroups',
    tags: ['applications.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    v.object({
      'application-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphGetMemberObjects = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.getMemberObjects',
    tags: ['applications.Actions'],
    summary: 'Invoke action getMemberObjects',
    description:
      'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
    successStatus: 201,
  })
  .input(
    v.object({
      'application-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphRemoveKey = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.removeKey',
    tags: ['applications.Actions'],
    summary: 'Invoke action removeKey',
    description:
      'Remove a key credential from an application. This method along with addKey can be used by an application to automate rolling its expiring keys. As part of the request validation for this method, a proof of possession of an existing key is verified before the action can be performed.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const postApplicationsApplicationIdMicrosoftGraphRemovePassword = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.removePassword',
    tags: ['applications.Actions'],
    summary: 'Invoke action removePassword',
    description: 'Remove a password from an application.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const postApplicationsApplicationIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.restore',
    tags: ['applications.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(v.object({ 'application-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphSetVerifiedPublisher = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.setVerifiedPublisher',
    tags: ['applications.Actions'],
    summary: 'Invoke action setVerifiedPublisher',
    description:
      'Set the verifiedPublisher on an application. For more information, including prerequisites to setting a verified publisher, see Publisher verification.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), verifiedPublisherId: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdMicrosoftGraphUnsetVerifiedPublisher = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/microsoft.graph.unsetVerifiedPublisher',
    tags: ['applications.Actions'],
    summary: 'Invoke action unsetVerifiedPublisher',
    description:
      'Unset the verifiedPublisher previously set on an application, removing all verified publisher properties. For more information, see Publisher verification.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdOwners = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners',
    tags: ['applications.directoryObject'],
    summary: 'Get owners from applications',
    description:
      'Directory objects that are owners of the application. Read-only. Nullable. Supports $expand and $filter (/$count eq 0, /$count ne 0, /$count eq 1, /$count ne 1).',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdOwnersCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdOwnersRef = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/$ref',
    tags: ['applications.directoryObject'],
    summary: 'Get ref of owners from applications',
    description:
      'Directory objects that are owners of the application. Read-only. Nullable. Supports $expand and $filter (/$count eq 0, /$count ne 0, /$count eq 1, /$count ne 1).',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const postApplicationsApplicationIdOwnersRef = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/owners/$ref',
    tags: ['applications.directoryObject'],
    summary: 'Create new navigation property ref to owners for applications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdOwnersMicrosoftGraphAppRoleAssignment = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/microsoft.graph.appRoleAssignment',
    tags: ['directoryObject.appRoleAssignment'],
    summary:
      'Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdOwnersMicrosoftGraphAppRoleAssignmentCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/microsoft.graph.appRoleAssignment/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdOwnersMicrosoftGraphEndpoint = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/microsoft.graph.endpoint',
    tags: ['directoryObject.endpoint'],
    summary:
      'Get the items of type microsoft.graph.endpoint in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdOwnersMicrosoftGraphEndpointCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/microsoft.graph.endpoint/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdOwnersMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdOwnersMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdOwnersMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdOwnersMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationIdOwnersDirectoryObjectIdRef = os
  .route({
    method: 'DELETE',
    path: '/applications/{application-id}/owners/{directoryObject-id}/$ref',
    tags: ['applications.directoryObject'],
    summary: 'Delete ref of navigation property owners for applications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'directoryObject-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/{directoryObject-id}/microsoft.graph.appRoleAssignment',
    tags: ['directoryObject.appRoleAssignment'],
    summary:
      'Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/{directoryObject-id}/microsoft.graph.endpoint',
    tags: ['directoryObject.endpoint'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.endpoint',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/{directoryObject-id}/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/owners/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdTokenIssuancePolicies = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/tokenIssuancePolicies',
    tags: ['applications.tokenIssuancePolicy'],
    summary: 'List assigned tokenIssuancePolicies',
    description: 'List the tokenIssuancePolicy objects that are assigned to an application.',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdTokenIssuancePoliciesCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/tokenIssuancePolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdTokenIssuancePoliciesRef = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/tokenIssuancePolicies/$ref',
    tags: ['applications.tokenIssuancePolicy'],
    summary: 'List assigned tokenIssuancePolicies',
    description: 'List the tokenIssuancePolicy objects that are assigned to an application.',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const postApplicationsApplicationIdTokenIssuancePoliciesRef = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/tokenIssuancePolicies/$ref',
    tags: ['applications.tokenIssuancePolicy'],
    summary: 'Create new navigation property ref to tokenIssuancePolicies for applications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationIdTokenIssuancePoliciesTokenIssuancePolicyIdRef = os
  .route({
    method: 'DELETE',
    path: '/applications/{application-id}/tokenIssuancePolicies/{tokenIssuancePolicy-id}/$ref',
    tags: ['applications.tokenIssuancePolicy'],
    summary: 'Delete ref of navigation property tokenIssuancePolicies for applications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'tokenIssuancePolicy-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdTokenLifetimePolicies = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/tokenLifetimePolicies',
    tags: ['applications.tokenLifetimePolicy'],
    summary: 'List assigned tokenLifetimePolicy',
    description: 'List the tokenLifetimePolicy objects that are assigned to an application.',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const getApplicationsApplicationIdTokenLifetimePoliciesCount = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/tokenLifetimePolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'application-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdTokenLifetimePoliciesRef = os
  .route({
    method: 'GET',
    path: '/applications/{application-id}/tokenLifetimePolicies/$ref',
    tags: ['applications.tokenLifetimePolicy'],
    summary: 'List assigned tokenLifetimePolicy',
    description: 'List the tokenLifetimePolicy objects that are assigned to an application.',
  })
  .input(
    v.object({
      'application-id': v.string(),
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

export const postApplicationsApplicationIdTokenLifetimePoliciesRef = os
  .route({
    method: 'POST',
    path: '/applications/{application-id}/tokenLifetimePolicies/$ref',
    tags: ['applications.tokenLifetimePolicy'],
    summary: 'Create new navigation property ref to tokenLifetimePolicies for applications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationIdTokenLifetimePoliciesTokenLifetimePolicyIdRef = os
  .route({
    method: 'DELETE',
    path: '/applications/{application-id}/tokenLifetimePolicies/{tokenLifetimePolicy-id}/$ref',
    tags: ['applications.tokenLifetimePolicy'],
    summary: 'Delete ref of navigation property tokenLifetimePolicies for applications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'tokenLifetimePolicy-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
