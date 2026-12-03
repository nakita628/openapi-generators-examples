import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphAssignmentOrderSchema,
  MicrosoftGraphAuthenticationContextClassReferenceSchema,
  MicrosoftGraphB2xIdentityUserFlowSchema,
  MicrosoftGraphConditionalAccessPolicySchema,
  MicrosoftGraphConditionalAccessRootSchema,
  MicrosoftGraphIdentityApiConnectorSchema,
  MicrosoftGraphIdentityContainerSchema,
  MicrosoftGraphIdentityProviderBaseSchema,
  MicrosoftGraphIdentityUserFlowAttributeSchema,
  MicrosoftGraphNamedLocationSchema,
} from '../components'

export const getIdentity = os
  .route({
    method: 'GET',
    path: '/identity',
    tags: ['identity.identityContainer'],
    summary: 'Get identity',
  })
  .input(
    v.object({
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
              'apiConnectors',
              'b2xUserFlows',
              'identityProviders',
              'userFlowAttributes',
              'conditionalAccess',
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
              'apiConnectors',
              'b2xUserFlows',
              'identityProviders',
              'userFlowAttributes',
              'conditionalAccess',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentity = os
  .route({
    method: 'PATCH',
    path: '/identity',
    tags: ['identity.identityContainer'],
    summary: 'Update identity',
  })
  .input(MicrosoftGraphIdentityContainerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityApiConnectors = os
  .route({
    method: 'GET',
    path: '/identity/apiConnectors',
    tags: ['identity.identityApiConnector'],
    summary: 'List identityApiConnectors',
    description: 'Read the properties of an identityApiConnector object.',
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
              'authenticationConfiguration',
              'authenticationConfiguration desc',
              'displayName',
              'displayName desc',
              'targetUrl',
              'targetUrl desc',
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
          v.array(v.picklist(['id', 'authenticationConfiguration', 'displayName', 'targetUrl'])),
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

export const postIdentityApiConnectors = os
  .route({
    method: 'POST',
    path: '/identity/apiConnectors',
    tags: ['identity.identityApiConnector'],
    summary: 'Create identityApiConnector',
    description: 'Create a new identityApiConnector object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphIdentityApiConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityApiConnectorsCount = os
  .route({
    method: 'GET',
    path: '/identity/apiConnectors/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityApiConnectorsIdentityApiConnectorId = os
  .route({
    method: 'GET',
    path: '/identity/apiConnectors/{identityApiConnector-id}',
    tags: ['identity.identityApiConnector'],
    summary: 'Get apiConnectors from identity',
    description: 'Represents entry point for API connectors.',
  })
  .input(
    v.object({
      'identityApiConnector-id': v.string(),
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
          v.array(v.picklist(['id', 'authenticationConfiguration', 'displayName', 'targetUrl'])),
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

export const deleteIdentityApiConnectorsIdentityApiConnectorId = os
  .route({
    method: 'DELETE',
    path: '/identity/apiConnectors/{identityApiConnector-id}',
    tags: ['identity.identityApiConnector'],
    summary: 'Delete navigation property apiConnectors for identity',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'identityApiConnector-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityApiConnectorsIdentityApiConnectorId = os
  .route({
    method: 'PATCH',
    path: '/identity/apiConnectors/{identityApiConnector-id}',
    tags: ['identity.identityApiConnector'],
    summary: 'Update the navigation property apiConnectors in identity',
  })
  .input(v.object({ 'identityApiConnector-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityApiConnectorsIdentityApiConnectorIdMicrosoftGraphUploadClientCertificate =
  os
    .route({
      method: 'POST',
      path: '/identity/apiConnectors/{identityApiConnector-id}/microsoft.graph.uploadClientCertificate',
      tags: ['identity.Actions'],
      summary: 'Invoke action uploadClientCertificate',
      description:
        "Upload a PKCS 12 format key (.pfx) to an API connector's authentication configuration. The input is a base-64 encoded value of the PKCS 12 certificate contents. This method returns an apiConnector.",
      successStatus: 201,
    })
    .input(
      v.object({
        'identityApiConnector-id': v.string(),
        password: v.optional(v.nullable(v.string())),
        pkcs12Value: v.optional(v.nullable(v.string())),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlows = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'List b2xIdentityUserFlows',
    description: 'Retrieve a list of b2xIdentityUserFlow objects.',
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
              'userFlowType',
              'userFlowType desc',
              'userFlowTypeVersion',
              'userFlowTypeVersion desc',
              'apiConnectorConfiguration',
              'apiConnectorConfiguration desc',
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
              'userFlowType',
              'userFlowTypeVersion',
              'apiConnectorConfiguration',
              'identityProviders',
              'languages',
              'userAttributeAssignments',
              'userFlowIdentityProviders',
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
              'identityProviders',
              'languages',
              'userAttributeAssignments',
              'userFlowIdentityProviders',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityB2xUserFlows = os
  .route({
    method: 'POST',
    path: '/identity/b2xUserFlows',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Create b2xIdentityUserFlow',
    description: 'Create a new b2xIdentityUserFlow object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphB2xIdentityUserFlowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsCount = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowId = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Get b2xUserFlows from identity',
    description: 'Represents entry point for B2X/self-service sign-up identity userflows.',
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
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
              'userFlowType',
              'userFlowTypeVersion',
              'apiConnectorConfiguration',
              'identityProviders',
              'languages',
              'userAttributeAssignments',
              'userFlowIdentityProviders',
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
              'identityProviders',
              'languages',
              'userAttributeAssignments',
              'userFlowIdentityProviders',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowId = os
  .route({
    method: 'DELETE',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Delete navigation property b2xUserFlows for identity',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'b2xIdentityUserFlow-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityB2xUserFlowsB2xIdentityUserFlowId = os
  .route({
    method: 'PATCH',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Update the navigation property b2xUserFlows in identity',
  })
  .input(v.object({ 'b2xIdentityUserFlow-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProviders = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/identityProviders',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'List identityProviders',
    description: 'Get the identity providers in a b2xIdentityUserFlow object.',
    deprecated: true,
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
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
              'clientSecret',
              'clientSecret desc',
              'name',
              'name desc',
              'type',
              'type desc',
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
          v.array(v.picklist(['id', 'clientId', 'clientSecret', 'name', 'type'])),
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

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersCount = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/identityProviders/$count',
    summary: 'Get the number of the resource',
    deprecated: true,
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersIdentityProviderId = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/identityProviders/{identityProvider-id}',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Get identityProviders from identity',
    description: 'The identity providers included in the user flow.',
    deprecated: true,
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
      'identityProvider-id': v.string(),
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
          v.array(v.picklist(['id', 'clientId', 'clientSecret', 'name', 'type'])),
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

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'List languages',
    description: 'Retrieve a list of languages supported for customization in a B2X user flow.',
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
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
              'isEnabled',
              'isEnabled desc',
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
          v.array(v.picklist(['id', 'displayName', 'isEnabled', 'defaultPages', 'overridesPages'])),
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
          v.array(v.picklist(['*', 'defaultPages', 'overridesPages'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages = os
  .route({
    method: 'POST',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Create new navigation property to languages for identity',
    successStatus: 201,
  })
  .input(v.object({ 'b2xIdentityUserFlow-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesCount = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Get languages from identity',
      description:
        'The languages supported for customization within the user flow. Language customization is enabled by default in self-service sign-up user flow. You cannot create custom languages in self-service sign-up user flows.',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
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
              v.picklist(['id', 'displayName', 'isEnabled', 'defaultPages', 'overridesPages']),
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
            v.array(v.picklist(['*', 'defaultPages', 'overridesPages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId =
  os
    .route({
      method: 'DELETE',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Delete navigation property languages for identity',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId =
  os
    .route({
      method: 'PATCH',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Update the navigation property languages in identity',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/defaultPages',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Get defaultPages from identity',
      description:
        'Collection of pages with the default content to display in a user flow for a specified language. This collection does not allow any kind of modification.',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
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
            v.array(v.picklist(['id', 'id desc'])),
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
            v.array(v.literal('id')),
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

export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages =
  os
    .route({
      method: 'POST',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/defaultPages',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Create new navigation property to defaultPages for identity',
      successStatus: 201,
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesCount =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/defaultPages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/defaultPages/{userFlowLanguagePage-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Get defaultPages from identity',
      description:
        'Collection of pages with the default content to display in a user flow for a specified language. This collection does not allow any kind of modification.',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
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
            v.array(v.literal('id')),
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

export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId =
  os
    .route({
      method: 'DELETE',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/defaultPages/{userFlowLanguagePage-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Delete navigation property defaultPages for identity',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId =
  os
    .route({
      method: 'PATCH',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/defaultPages/{userFlowLanguagePage-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Update the navigation property defaultPages in identity',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/defaultPages/{userFlowLanguagePage-id}/$value',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Get media content for the navigation property defaultPages from identity',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue =
  os
    .route({
      method: 'PUT',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/defaultPages/{userFlowLanguagePage-id}/$value',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Update media content for the navigation property defaultPages in identity',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/overridesPages',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'List overridesPages',
      description:
        'Get the userFlowLanguagePage resources from the overridesPages navigation property. These pages are used to customize the values shown to the user during a user journey in a user flow.',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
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
            v.array(v.picklist(['id', 'id desc'])),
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
            v.array(v.literal('id')),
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

export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages =
  os
    .route({
      method: 'POST',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/overridesPages',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Create new navigation property to overridesPages for identity',
      successStatus: 201,
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesCount =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/overridesPages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/overridesPages/{userFlowLanguagePage-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Get overridesPages from identity',
      description:
        'Collection of pages with the overrides messages to display in a user flow for a specified language. This collection only allows to modify the content of the page, any other modification is not allowed (creation or deletion of pages).',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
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
            v.array(v.literal('id')),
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

export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId =
  os
    .route({
      method: 'DELETE',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/overridesPages/{userFlowLanguagePage-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Delete navigation property overridesPages for identity',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId =
  os
    .route({
      method: 'PATCH',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/overridesPages/{userFlowLanguagePage-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Update the navigation property overridesPages in identity',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/overridesPages/{userFlowLanguagePage-id}/$value',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Get media content for the navigation property overridesPages from identity',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue =
  os
    .route({
      method: 'PUT',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/languages/{userFlowLanguageConfiguration-id}/overridesPages/{userFlowLanguagePage-id}/$value',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Update media content for the navigation property overridesPages in identity',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        'userFlowLanguagePage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'List userAttributeAssignments',
    description:
      'Get the identityUserFlowAttributeAssignment resources from the userAttributeAssignments navigation property in a b2xIdentityUserFlow.',
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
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
              'isOptional',
              'isOptional desc',
              'requiresVerification',
              'requiresVerification desc',
              'userAttributeValues',
              'userAttributeValues desc',
              'userInputType',
              'userInputType desc',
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
              'isOptional',
              'requiresVerification',
              'userAttributeValues',
              'userInputType',
              'userAttribute',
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
          v.array(v.picklist(['*', 'userAttribute'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments = os
  .route({
    method: 'POST',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Create userAttributeAssignments',
    description:
      'Create a new identityUserFlowAttributeAssignment object in a b2xIdentityUserFlow.',
    successStatus: 201,
  })
  .input(v.object({ 'b2xIdentityUserFlow-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphGetOrder =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments/microsoft.graph.getOrder()',
      tags: ['identity.Functions'],
      summary: 'Invoke function getOrder',
    })
    .input(v.object({ 'b2xIdentityUserFlow-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphSetOrder =
  os
    .route({
      method: 'POST',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments/microsoft.graph.setOrder',
      tags: ['identity.Actions'],
      summary: 'Invoke action setOrder',
      description:
        'Set the order of identityUserFlowAttributeAssignments being collected within a user flow.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        newAssignmentOrder: v.optional(
          v.union([MicrosoftGraphAssignmentOrderSchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments/{identityUserFlowAttributeAssignment-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Get userAttributeAssignments from identity',
      description: 'The user attribute assignments included in the user flow.',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'identityUserFlowAttributeAssignment-id': v.string(),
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
                'isOptional',
                'requiresVerification',
                'userAttributeValues',
                'userInputType',
                'userAttribute',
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
            v.array(v.picklist(['*', 'userAttribute'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments/{identityUserFlowAttributeAssignment-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Delete navigation property userAttributeAssignments for identity',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'identityUserFlowAttributeAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments/{identityUserFlowAttributeAssignment-id}',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Update the navigation property userAttributeAssignments in identity',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'identityUserFlowAttributeAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentIdUserAttribute =
  os
    .route({
      method: 'GET',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments/{identityUserFlowAttributeAssignment-id}/userAttribute',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Get userAttribute from identity',
      description: 'The user attribute that you want to add to your user flow.',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'identityUserFlowAttributeAssignment-id': v.string(),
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
              v.picklist(['id', 'dataType', 'description', 'displayName', 'userFlowAttributeType']),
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

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProviders = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userFlowIdentityProviders',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Get userFlowIdentityProviders from identity',
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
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
          v.array(v.picklist(['id', 'displayName'])),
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

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersCount = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userFlowIdentityProviders/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef = os
  .route({
    method: 'GET',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userFlowIdentityProviders/$ref',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Get ref of userFlowIdentityProviders from identity',
  })
  .input(
    v.object({
      'b2xIdentityUserFlow-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef = os
  .route({
    method: 'POST',
    path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userFlowIdentityProviders/$ref',
    tags: ['identity.b2xIdentityUserFlow'],
    summary: 'Create new navigation property ref to userFlowIdentityProviders for identity',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'b2xIdentityUserFlow-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersIdentityProviderBaseIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userFlowIdentityProviders/{identityProviderBase-id}/$ref',
      tags: ['identity.b2xIdentityUserFlow'],
      summary: 'Delete ref of navigation property userFlowIdentityProviders for identity',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'identityProviderBase-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccess = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Get conditionalAccess from identity',
    description: 'the entry point for the Conditional Access (CA) object model.',
  })
  .input(
    v.object({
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
              'authenticationContextClassReferences',
              'namedLocations',
              'policies',
              'templates',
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
              'authenticationContextClassReferences',
              'namedLocations',
              'policies',
              'templates',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityConditionalAccess = os
  .route({
    method: 'DELETE',
    path: '/identity/conditionalAccess',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Delete navigation property conditionalAccess for identity',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityConditionalAccess = os
  .route({
    method: 'PATCH',
    path: '/identity/conditionalAccess',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Update the navigation property conditionalAccess in identity',
  })
  .input(MicrosoftGraphConditionalAccessRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessAuthenticationContextClassReferences = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/authenticationContextClassReferences',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'List authenticationContextClassReferences',
    description: 'Retrieve a list of authenticationContextClassReference objects.',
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'isAvailable',
              'isAvailable desc',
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
          v.array(v.picklist(['id', 'description', 'displayName', 'isAvailable'])),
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

export const postIdentityConditionalAccessAuthenticationContextClassReferences = os
  .route({
    method: 'POST',
    path: '/identity/conditionalAccess/authenticationContextClassReferences',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Create new navigation property to authenticationContextClassReferences for identity',
    successStatus: 201,
  })
  .input(MicrosoftGraphAuthenticationContextClassReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessAuthenticationContextClassReferencesCount = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/authenticationContextClassReferences/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId =
  os
    .route({
      method: 'GET',
      path: '/identity/conditionalAccess/authenticationContextClassReferences/{authenticationContextClassReference-id}',
      tags: ['identity.conditionalAccessRoot'],
      summary: 'Get authenticationContextClassReferences from identity',
      description:
        'Read-only. Nullable. Returns a collection of the specified authentication context class references.',
    })
    .input(
      v.object({
        'authenticationContextClassReference-id': v.string(),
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
            v.array(v.picklist(['id', 'description', 'displayName', 'isAvailable'])),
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

export const deleteIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId =
  os
    .route({
      method: 'DELETE',
      path: '/identity/conditionalAccess/authenticationContextClassReferences/{authenticationContextClassReference-id}',
      tags: ['identity.conditionalAccessRoot'],
      summary: 'Delete navigation property authenticationContextClassReferences for identity',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'authenticationContextClassReference-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId =
  os
    .route({
      method: 'PATCH',
      path: '/identity/conditionalAccess/authenticationContextClassReferences/{authenticationContextClassReference-id}',
      tags: ['identity.conditionalAccessRoot'],
      summary: 'Update the navigation property authenticationContextClassReferences in identity',
    })
    .input(v.object({ 'authenticationContextClassReference-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessNamedLocations = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/namedLocations',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'List namedLocations',
    description: 'Get a list of namedLocation objects.',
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
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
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
          v.array(v.picklist(['id', 'createdDateTime', 'displayName', 'modifiedDateTime'])),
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

export const postIdentityConditionalAccessNamedLocations = os
  .route({
    method: 'POST',
    path: '/identity/conditionalAccess/namedLocations',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Create namedLocation',
    description:
      'Create a new namedLocation object. Named locations can be either ipNamedLocation or countryNamedLocation objects.',
    successStatus: 201,
  })
  .input(MicrosoftGraphNamedLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessNamedLocationsCount = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/namedLocations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessNamedLocationsNamedLocationId = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/namedLocations/{namedLocation-id}',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Get namedLocations from identity',
    description: 'Read-only. Nullable. Returns a collection of the specified named locations.',
  })
  .input(
    v.object({
      'namedLocation-id': v.string(),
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
          v.array(v.picklist(['id', 'createdDateTime', 'displayName', 'modifiedDateTime'])),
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

export const deleteIdentityConditionalAccessNamedLocationsNamedLocationId = os
  .route({
    method: 'DELETE',
    path: '/identity/conditionalAccess/namedLocations/{namedLocation-id}',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Delete navigation property namedLocations for identity',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'namedLocation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityConditionalAccessNamedLocationsNamedLocationId = os
  .route({
    method: 'PATCH',
    path: '/identity/conditionalAccess/namedLocations/{namedLocation-id}',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Update the navigation property namedLocations in identity',
  })
  .input(v.object({ 'namedLocation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessPolicies = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/policies',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'List policies',
    description: 'Retrieve a list of conditionalAccessPolicy objects.',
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

export const postIdentityConditionalAccessPolicies = os
  .route({
    method: 'POST',
    path: '/identity/conditionalAccess/policies',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Create conditionalAccessPolicy',
    description: 'Create a new conditionalAccessPolicy.',
    successStatus: 201,
  })
  .input(MicrosoftGraphConditionalAccessPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessPoliciesCount = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/policies/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessPoliciesConditionalAccessPolicyId = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/policies/{conditionalAccessPolicy-id}',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Get policies from identity',
    description:
      'Read-only. Nullable. Returns a collection of the specified Conditional Access (CA) policies.',
  })
  .input(
    v.object({
      'conditionalAccessPolicy-id': v.string(),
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

export const deleteIdentityConditionalAccessPoliciesConditionalAccessPolicyId = os
  .route({
    method: 'DELETE',
    path: '/identity/conditionalAccess/policies/{conditionalAccessPolicy-id}',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Delete navigation property policies for identity',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'conditionalAccessPolicy-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityConditionalAccessPoliciesConditionalAccessPolicyId = os
  .route({
    method: 'PATCH',
    path: '/identity/conditionalAccess/policies/{conditionalAccessPolicy-id}',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Update the navigation property policies in identity',
  })
  .input(v.object({ 'conditionalAccessPolicy-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessTemplates = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/templates',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'List conditionalAccessTemplates',
    description: 'Get a list of the conditionalAccessTemplate objects and their properties.',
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
              'description',
              'description desc',
              'details',
              'details desc',
              'name',
              'name desc',
              'scenarios',
              'scenarios desc',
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
          v.array(v.picklist(['id', 'description', 'details', 'name', 'scenarios'])),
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

export const getIdentityConditionalAccessTemplatesCount = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/templates/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityConditionalAccessTemplatesConditionalAccessTemplateId = os
  .route({
    method: 'GET',
    path: '/identity/conditionalAccess/templates/{conditionalAccessTemplate-id}',
    tags: ['identity.conditionalAccessRoot'],
    summary: 'Get templates from identity',
    description:
      'Read-only. Nullable. Returns a collection of the specified Conditional Access templates.',
  })
  .input(
    v.object({
      'conditionalAccessTemplate-id': v.string(),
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
          v.array(v.picklist(['id', 'description', 'details', 'name', 'scenarios'])),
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

export const getIdentityIdentityProviders = os
  .route({
    method: 'GET',
    path: '/identity/identityProviders',
    tags: ['identity.identityProviderBase'],
    summary: 'List identityProviders',
    description:
      'Get a collection of identity provider resources that are configured for a tenant, and that are derived from identityProviderBase. For an Azure AD tenant, the providers can be socialIdentityProviders or builtinIdentityProviders objects. For an Azure AD B2C, the providers can be socialIdentityProvider, or appleManagedIdentityProvider objects.',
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
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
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
          v.array(v.picklist(['id', 'displayName'])),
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

export const postIdentityIdentityProviders = os
  .route({
    method: 'POST',
    path: '/identity/identityProviders',
    tags: ['identity.identityProviderBase'],
    summary: 'Create identityProvider',
    description:
      'Create an identity provider object that is of the type specified in the request body. Among the types of providers derived from identityProviderBase, you can currently create a socialIdentityProvider resource in Azure AD. In Azure AD B2C, this operation can currently create a socialIdentityProvider, or an appleManagedIdentityProvider resource.',
    successStatus: 201,
  })
  .input(MicrosoftGraphIdentityProviderBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityIdentityProvidersCount = os
  .route({
    method: 'GET',
    path: '/identity/identityProviders/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityIdentityProvidersMicrosoftGraphAvailableProviderTypes = os
  .route({
    method: 'GET',
    path: '/identity/identityProviders/microsoft.graph.availableProviderTypes()',
    tags: ['identity.Functions'],
    summary: 'Invoke function availableProviderTypes',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityIdentityProvidersIdentityProviderBaseId = os
  .route({
    method: 'GET',
    path: '/identity/identityProviders/{identityProviderBase-id}',
    tags: ['identity.identityProviderBase'],
    summary: 'Get identityProviders from identity',
  })
  .input(
    v.object({
      'identityProviderBase-id': v.string(),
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
          v.array(v.picklist(['id', 'displayName'])),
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

export const deleteIdentityIdentityProvidersIdentityProviderBaseId = os
  .route({
    method: 'DELETE',
    path: '/identity/identityProviders/{identityProviderBase-id}',
    tags: ['identity.identityProviderBase'],
    summary: 'Delete navigation property identityProviders for identity',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'identityProviderBase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityIdentityProvidersIdentityProviderBaseId = os
  .route({
    method: 'PATCH',
    path: '/identity/identityProviders/{identityProviderBase-id}',
    tags: ['identity.identityProviderBase'],
    summary: 'Update the navigation property identityProviders in identity',
  })
  .input(v.object({ 'identityProviderBase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityUserFlowAttributes = os
  .route({
    method: 'GET',
    path: '/identity/userFlowAttributes',
    tags: ['identity.identityUserFlowAttribute'],
    summary: 'List identityUserFlowAttributes',
    description: 'Retrieve a list of identityUserFlowAttribute objects.',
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
              'dataType',
              'dataType desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'userFlowAttributeType',
              'userFlowAttributeType desc',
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
            v.picklist(['id', 'dataType', 'description', 'displayName', 'userFlowAttributeType']),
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

export const postIdentityUserFlowAttributes = os
  .route({
    method: 'POST',
    path: '/identity/userFlowAttributes',
    tags: ['identity.identityUserFlowAttribute'],
    summary: 'Create identityUserFlowAttribute',
    description: 'Create a new identityUserFlowAttribute object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphIdentityUserFlowAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityUserFlowAttributesCount = os
  .route({
    method: 'GET',
    path: '/identity/userFlowAttributes/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityUserFlowAttributesIdentityUserFlowAttributeId = os
  .route({
    method: 'GET',
    path: '/identity/userFlowAttributes/{identityUserFlowAttribute-id}',
    tags: ['identity.identityUserFlowAttribute'],
    summary: 'Get userFlowAttributes from identity',
    description: 'Represents entry point for identity userflow attributes.',
  })
  .input(
    v.object({
      'identityUserFlowAttribute-id': v.string(),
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
            v.picklist(['id', 'dataType', 'description', 'displayName', 'userFlowAttributeType']),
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

export const deleteIdentityUserFlowAttributesIdentityUserFlowAttributeId = os
  .route({
    method: 'DELETE',
    path: '/identity/userFlowAttributes/{identityUserFlowAttribute-id}',
    tags: ['identity.identityUserFlowAttribute'],
    summary: 'Delete navigation property userFlowAttributes for identity',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'identityUserFlowAttribute-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityUserFlowAttributesIdentityUserFlowAttributeId = os
  .route({
    method: 'PATCH',
    path: '/identity/userFlowAttributes/{identityUserFlowAttribute-id}',
    tags: ['identity.identityUserFlowAttribute'],
    summary: 'Update the navigation property userFlowAttributes in identity',
  })
  .input(v.object({ 'identityUserFlowAttribute-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
