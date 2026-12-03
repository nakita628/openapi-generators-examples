import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphDomainSchema } from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['domains.domain'],
    summary: 'List domains',
    description: 'Retrieve a list of domain objects.',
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
              'authenticationType',
              'authenticationType desc',
              'availabilityStatus',
              'availabilityStatus desc',
              'isAdminManaged',
              'isAdminManaged desc',
              'isDefault',
              'isDefault desc',
              'isInitial',
              'isInitial desc',
              'isRoot',
              'isRoot desc',
              'isVerified',
              'isVerified desc',
              'manufacturer',
              'manufacturer desc',
              'model',
              'model desc',
              'passwordNotificationWindowInDays',
              'passwordNotificationWindowInDays desc',
              'passwordValidityPeriodInDays',
              'passwordValidityPeriodInDays desc',
              'state',
              'state desc',
              'supportedServices',
              'supportedServices desc',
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
              'authenticationType',
              'availabilityStatus',
              'isAdminManaged',
              'isDefault',
              'isInitial',
              'isRoot',
              'isVerified',
              'manufacturer',
              'model',
              'passwordNotificationWindowInDays',
              'passwordValidityPeriodInDays',
              'state',
              'supportedServices',
              'domainNameReferences',
              'federationConfiguration',
              'serviceConfigurationRecords',
              'verificationDnsRecords',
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
              'domainNameReferences',
              'federationConfiguration',
              'serviceConfigurationRecords',
              'verificationDnsRecords',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomains = os
  .route({
    method: 'POST',
    path: '/domains',
    tags: ['domains.domain'],
    summary: 'Create domain',
    description:
      'Adds a domain to the tenant. **Important**: You cannot use an associated domain with your Azure AD tenant until ownership is verified. See List verificationDnsRecords for details. Root domains require verification. For example, contoso.com requires verification. If a root domain is verified, subdomains of the root domain are automatically verified. For example, subdomain.contoso.com is automatically be verified if contoso.com has been verified.',
    successStatus: 201,
  })
  .input(MicrosoftGraphDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsCount = os
  .route({ method: 'GET', path: '/domains/$count', summary: 'Get the number of the resource' })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainId = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}',
    tags: ['domains.domain'],
    summary: 'Get domain',
    description: 'Retrieve the properties and relationships of domain object.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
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
              'authenticationType',
              'availabilityStatus',
              'isAdminManaged',
              'isDefault',
              'isInitial',
              'isRoot',
              'isVerified',
              'manufacturer',
              'model',
              'passwordNotificationWindowInDays',
              'passwordValidityPeriodInDays',
              'state',
              'supportedServices',
              'domainNameReferences',
              'federationConfiguration',
              'serviceConfigurationRecords',
              'verificationDnsRecords',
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
              'domainNameReferences',
              'federationConfiguration',
              'serviceConfigurationRecords',
              'verificationDnsRecords',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain-id}',
    tags: ['domains.domain'],
    summary: 'Delete domain',
    description: 'Deletes a domain from a tenant.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'domain-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainsDomainId = os
  .route({
    method: 'PATCH',
    path: '/domains/{domain-id}',
    tags: ['domains.domain'],
    summary: 'Update domain',
    description: 'Update the properties of domain object.',
  })
  .input(v.object({ 'domain-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdDomainNameReferences = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/domainNameReferences',
    tags: ['domains.directoryObject'],
    summary: 'List domainNameReferences',
    description:
      'Retrieve a list of directoryObject with a reference to the domain. The returned list will contain all directory objects that have a dependency on the domain.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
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

export const getDomainsDomainIdDomainNameReferencesCount = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/domainNameReferences/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'domain-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdDomainNameReferencesDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/domainNameReferences/{directoryObject-id}',
    tags: ['domains.directoryObject'],
    summary: 'Get domainNameReferences from domains',
    description:
      'The objects such as users and groups that reference the domain ID. Read-only, Nullable. Supports $expand and $filter by the OData type of objects returned. For example /domains/{domainId}/domainNameReferences/microsoft.graph.user and /domains/{domainId}/domainNameReferences/microsoft.graph.group.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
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

export const getDomainsDomainIdFederationConfiguration = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/federationConfiguration',
    tags: ['domains.internalDomainFederation'],
    summary: 'Get federationConfiguration from domains',
    description:
      'Domain settings configured by a customer when federated with Azure AD. Supports $expand.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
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
              'displayName',
              'displayName desc',
              'issuerUri',
              'issuerUri desc',
              'metadataExchangeUri',
              'metadataExchangeUri desc',
              'passiveSignInUri',
              'passiveSignInUri desc',
              'preferredAuthenticationProtocol',
              'preferredAuthenticationProtocol desc',
              'signingCertificate',
              'signingCertificate desc',
              'activeSignInUri',
              'activeSignInUri desc',
              'federatedIdpMfaBehavior',
              'federatedIdpMfaBehavior desc',
              'isSignedAuthenticationRequestRequired',
              'isSignedAuthenticationRequestRequired desc',
              'nextSigningCertificate',
              'nextSigningCertificate desc',
              'promptLoginBehavior',
              'promptLoginBehavior desc',
              'signingCertificateUpdateStatus',
              'signingCertificateUpdateStatus desc',
              'signOutUri',
              'signOutUri desc',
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
              'displayName',
              'issuerUri',
              'metadataExchangeUri',
              'passiveSignInUri',
              'preferredAuthenticationProtocol',
              'signingCertificate',
              'activeSignInUri',
              'federatedIdpMfaBehavior',
              'isSignedAuthenticationRequestRequired',
              'nextSigningCertificate',
              'promptLoginBehavior',
              'signingCertificateUpdateStatus',
              'signOutUri',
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

export const postDomainsDomainIdFederationConfiguration = os
  .route({
    method: 'POST',
    path: '/domains/{domain-id}/federationConfiguration',
    tags: ['domains.internalDomainFederation'],
    summary: 'Create federationConfiguration',
    description: 'Create a new internalDomainFederation object.',
    successStatus: 201,
  })
  .input(v.object({ 'domain-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdFederationConfigurationCount = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/federationConfiguration/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'domain-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdFederationConfigurationInternalDomainFederationId = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/federationConfiguration/{internalDomainFederation-id}',
    tags: ['domains.internalDomainFederation'],
    summary: 'Get federationConfiguration from domains',
    description:
      'Domain settings configured by a customer when federated with Azure AD. Supports $expand.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
      'internalDomainFederation-id': v.string(),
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
              'displayName',
              'issuerUri',
              'metadataExchangeUri',
              'passiveSignInUri',
              'preferredAuthenticationProtocol',
              'signingCertificate',
              'activeSignInUri',
              'federatedIdpMfaBehavior',
              'isSignedAuthenticationRequestRequired',
              'nextSigningCertificate',
              'promptLoginBehavior',
              'signingCertificateUpdateStatus',
              'signOutUri',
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

export const deleteDomainsDomainIdFederationConfigurationInternalDomainFederationId = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain-id}/federationConfiguration/{internalDomainFederation-id}',
    tags: ['domains.internalDomainFederation'],
    summary: 'Delete navigation property federationConfiguration for domains',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'domain-id': v.string(), 'internalDomainFederation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainsDomainIdFederationConfigurationInternalDomainFederationId = os
  .route({
    method: 'PATCH',
    path: '/domains/{domain-id}/federationConfiguration/{internalDomainFederation-id}',
    tags: ['domains.internalDomainFederation'],
    summary: 'Update the navigation property federationConfiguration in domains',
  })
  .input(v.object({ 'domain-id': v.string(), 'internalDomainFederation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainIdMicrosoftGraphForceDelete = os
  .route({
    method: 'POST',
    path: '/domains/{domain-id}/microsoft.graph.forceDelete',
    tags: ['domains.Actions'],
    summary: 'Invoke action forceDelete',
    description:
      'Deletes a domain using an asynchronous long-running operation. Prior to calling forceDelete, you must update or remove any references to **Exchange** as the provisioning service. The following actions are performed as part of this operation: After the domain deletion completes, API operations for the deleted domain will return a HTTP 404 status code. To verify deletion of a domain, you can perform a get domain operation.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'domain-id': v.string(),
      disableUserAccounts: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainIdMicrosoftGraphPromote = os
  .route({
    method: 'POST',
    path: '/domains/{domain-id}/microsoft.graph.promote',
    tags: ['domains.Actions'],
    summary: 'Invoke action promote',
    successStatus: 201,
  })
  .input(v.object({ 'domain-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainIdMicrosoftGraphVerify = os
  .route({
    method: 'POST',
    path: '/domains/{domain-id}/microsoft.graph.verify',
    tags: ['domains.Actions'],
    summary: 'Invoke action verify',
    description: 'Validates the ownership of the domain.',
    successStatus: 201,
  })
  .input(v.object({ 'domain-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdServiceConfigurationRecords = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/serviceConfigurationRecords',
    tags: ['domains.domainDnsRecord'],
    summary: 'List serviceConfigurationRecords',
    description:
      'Retrieves a list of domainDnsRecord objects needed to enable services for the domain. Use the returned list to add records to the zone file of the domain. This can be done through the domain registrar or DNS server configuration.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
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
              'isOptional',
              'isOptional desc',
              'label',
              'label desc',
              'recordType',
              'recordType desc',
              'supportedService',
              'supportedService desc',
              'ttl',
              'ttl desc',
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
            v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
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

export const postDomainsDomainIdServiceConfigurationRecords = os
  .route({
    method: 'POST',
    path: '/domains/{domain-id}/serviceConfigurationRecords',
    tags: ['domains.domainDnsRecord'],
    summary: 'Create new navigation property to serviceConfigurationRecords for domains',
    successStatus: 201,
  })
  .input(v.object({ 'domain-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdServiceConfigurationRecordsCount = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/serviceConfigurationRecords/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'domain-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/serviceConfigurationRecords/{domainDnsRecord-id}',
    tags: ['domains.domainDnsRecord'],
    summary: 'Get serviceConfigurationRecords from domains',
    description:
      'DNS records the customer adds to the DNS zone file of the domain before the domain can be used by Microsoft Online services. Read-only, Nullable. Supports $expand.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
      'domainDnsRecord-id': v.string(),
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
            v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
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

export const deleteDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain-id}/serviceConfigurationRecords/{domainDnsRecord-id}',
    tags: ['domains.domainDnsRecord'],
    summary: 'Delete navigation property serviceConfigurationRecords for domains',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'domain-id': v.string(), 'domainDnsRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId = os
  .route({
    method: 'PATCH',
    path: '/domains/{domain-id}/serviceConfigurationRecords/{domainDnsRecord-id}',
    tags: ['domains.domainDnsRecord'],
    summary: 'Update the navigation property serviceConfigurationRecords in domains',
  })
  .input(v.object({ 'domain-id': v.string(), 'domainDnsRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdVerificationDnsRecords = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/verificationDnsRecords',
    tags: ['domains.domainDnsRecord'],
    summary: 'List verificationDnsRecords',
    description:
      'Retrieve a list of domainDnsRecord objects. You cannot use an associated domain with your Azure AD tenant until ownership is verified. To verify the ownership of the domain, retrieve the domain verification records and add the details to the zone file of the domain. This can be done through the domain registrar or DNS server configuration. Root domains require verification. For example, contoso.com requires verification. If a root domain is verified, subdomains of the root domain are automatically verified. For example, subdomain.contoso.com is automatically be verified if contoso.com has been verified.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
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
              'isOptional',
              'isOptional desc',
              'label',
              'label desc',
              'recordType',
              'recordType desc',
              'supportedService',
              'supportedService desc',
              'ttl',
              'ttl desc',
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
            v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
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

export const postDomainsDomainIdVerificationDnsRecords = os
  .route({
    method: 'POST',
    path: '/domains/{domain-id}/verificationDnsRecords',
    tags: ['domains.domainDnsRecord'],
    summary: 'Create new navigation property to verificationDnsRecords for domains',
    successStatus: 201,
  })
  .input(v.object({ 'domain-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdVerificationDnsRecordsCount = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/verificationDnsRecords/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'domain-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'GET',
    path: '/domains/{domain-id}/verificationDnsRecords/{domainDnsRecord-id}',
    tags: ['domains.domainDnsRecord'],
    summary: 'Get verificationDnsRecords from domains',
    description:
      'DNS records that the customer adds to the DNS zone file of the domain before the customer can complete domain ownership verification with Azure AD. Read-only, Nullable. Supports $expand.',
  })
  .input(
    v.object({
      'domain-id': v.string(),
      'domainDnsRecord-id': v.string(),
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
            v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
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

export const deleteDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain-id}/verificationDnsRecords/{domainDnsRecord-id}',
    tags: ['domains.domainDnsRecord'],
    summary: 'Delete navigation property verificationDnsRecords for domains',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'domain-id': v.string(), 'domainDnsRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'PATCH',
    path: '/domains/{domain-id}/verificationDnsRecords/{domainDnsRecord-id}',
    tags: ['domains.domainDnsRecord'],
    summary: 'Update the navigation property verificationDnsRecords in domains',
  })
  .input(v.object({ 'domain-id': v.string(), 'domainDnsRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
