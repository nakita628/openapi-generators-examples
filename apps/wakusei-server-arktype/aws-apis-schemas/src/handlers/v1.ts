import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDiscovererResponseSchema,
  CreateRegistryResponseSchema,
  CreateSchemaResponseSchema,
  DescribeCodeBindingResponseSchema,
  DescribeDiscovererResponseSchema,
  DescribeRegistryResponseSchema,
  DescribeSchemaResponseSchema,
  ExportSchemaResponseSchema,
  GetCodeBindingSourceResponseSchema,
  GetDiscoveredSchemaResponseSchema,
  GetDiscoveredSchemaVersionItemInputSchema,
  GetResourcePolicyResponseSchema,
  ListDiscoverersResponseSchema,
  ListRegistriesResponseSchema,
  ListSchemaVersionsResponseSchema,
  ListSchemasResponseSchema,
  PutCodeBindingResponseSchema,
  PutResourcePolicyResponseSchema,
  SearchSchemasResponseSchema,
  StartDiscovererResponseSchema,
  StopDiscovererResponseSchema,
  StringSchema,
  UpdateDiscovererResponseSchema,
  UpdateRegistryResponseSchema,
  UpdateSchemaResponseSchema,
} from '../components'

export const getV1Discoverers = os
  .route({
    method: 'GET',
    path: '/v1/discoverers',
    description: 'List the discoverers.',
    successDescription: 'Success',
  })
  .input(
    type({
      'discovererIdPrefix?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string'),
      'sourceArnPrefix?': type('string'),
      'Limit?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListDiscoverersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Discoverers = os
  .route({
    method: 'POST',
    path: '/v1/discoverers',
    description: 'Creates a discoverer.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description for the discoverer.'),
      SourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The ARN of the event bus.'),
      'CrossAccount?': type('boolean').describe(
        'Support discovery of schemas in events sent to the bus from another account. (default: true).',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Key-value pairs associated with a resource.',
      ),
    }),
  )
  .output(CreateDiscovererResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RegistriesNameRegistryName = os
  .route({
    method: 'GET',
    path: '/v1/registries/name/{registryName}',
    description: 'Describes the registry.',
    successDescription: 'Success',
  })
  .input(type({ registryName: type('string') }))
  .output(DescribeRegistryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistriesNameRegistryName = os
  .route({
    method: 'POST',
    path: '/v1/registries/name/{registryName}',
    description: 'Creates a registry.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the registry to be created.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Key-value pairs associated with a resource.',
      ),
    }),
  )
  .output(CreateRegistryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1RegistriesNameRegistryName = os
  .route({
    method: 'PUT',
    path: '/v1/registries/name/{registryName}',
    description: 'Updates a registry.',
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the registry to update.'),
    }),
  )
  .output(UpdateRegistryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1RegistriesNameRegistryName = os
  .route({
    method: 'DELETE',
    path: '/v1/registries/name/{registryName}',
    description: 'Deletes a Registry.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ registryName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaName = os
  .route({
    method: 'GET',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
    description: 'Retrieve the schema definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      schemaName: type('string'),
      'schemaVersion?': type('string'),
    }),
  )
  .output(DescribeSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistriesNameRegistryNameSchemasNameSchemaName = os
  .route({
    method: 'POST',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
    description:
      '<p>Creates a schema definition.</p> <note><p>Inactive schemas will be deleted after two years.</p></note>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      schemaName: type('string'),
      Content: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe('The source of the schema definition.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the schema.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Key-value pairs associated with a resource.',
      ),
      Type: type("'OpenApi3' | 'JSONSchemaDraft4'").describe('The type of schema.'),
    }),
  )
  .output(CreateSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1RegistriesNameRegistryNameSchemasNameSchemaName = os
  .route({
    method: 'PUT',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
    description:
      '<p>Updates the schema definition</p> <note><p>Inactive schemas will be deleted after two years.</p></note>',
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      schemaName: type('string'),
      'ClientTokenId?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The ID of the client token.'),
      'Content?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe('The source of the schema definition.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the schema.'),
      'Type?': type("'OpenApi3' | 'JSONSchemaDraft4'").describe(
        'The schema type for the events schema.',
      ),
    }),
  )
  .output(UpdateSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1RegistriesNameRegistryNameSchemasNameSchemaName = os
  .route({
    method: 'DELETE',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
    description: 'Delete a schema definition.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ registryName: type('string'), schemaName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DiscoverersIdDiscovererId = os
  .route({
    method: 'GET',
    path: '/v1/discoverers/id/{discovererId}',
    description: 'Describes the discoverer.',
    successDescription: 'Success',
  })
  .input(type({ discovererId: type('string') }))
  .output(DescribeDiscovererResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1DiscoverersIdDiscovererId = os
  .route({
    method: 'PUT',
    path: '/v1/discoverers/id/{discovererId}',
    description: 'Updates the discoverer',
    successDescription: 'Success',
  })
  .input(
    type({
      discovererId: type('string'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the discoverer to update.'),
      'CrossAccount?': type('boolean').describe(
        'Support discovery of schemas in events sent to the bus from another account. (default: true)',
      ),
    }),
  )
  .output(UpdateDiscovererResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1DiscoverersIdDiscovererId = os
  .route({
    method: 'DELETE',
    path: '/v1/discoverers/id/{discovererId}',
    description: 'Deletes a discoverer.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ discovererId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Policy = os
  .route({
    method: 'GET',
    path: '/v1/policy',
    description: 'Retrieves the resource-based policy attached to a given registry.',
    successDescription: 'Success',
  })
  .input(type({ 'registryName?': type('string') }))
  .output(GetResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1Policy = os
  .route({
    method: 'PUT',
    path: '/v1/policy',
    description: 'The name of the policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      'registryName?': type('string'),
      Policy: type('string').describe('The resource-based policy.'),
      'RevisionId?': type('string').describe('The revision ID of the policy.'),
    }),
  )
  .output(PutResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Policy = os
  .route({
    method: 'DELETE',
    path: '/v1/policy',
    description: 'Delete the resource-based policy attached to the specified registry.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'registryName?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion = os
  .route({
    method: 'DELETE',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/version/{schemaVersion}',
    description: 'Delete the schema version definition',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      schemaName: type('string'),
      schemaVersion: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage = os
  .route({
    method: 'GET',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
    description: 'Describe the code binding URI.',
    successDescription: 'Success',
  })
  .input(
    type({
      language: type('string'),
      registryName: type('string'),
      schemaName: type('string'),
      'schemaVersion?': type('string'),
    }),
  )
  .output(DescribeCodeBindingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage = os
  .route({
    method: 'POST',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
    description: 'Put code binding URI',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      language: type('string'),
      registryName: type('string'),
      schemaName: type('string'),
      'schemaVersion?': type('string'),
    }),
  )
  .output(PutCodeBindingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType = os
  .route({
    method: 'GET',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/export#type',
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      schemaName: type('string'),
      'schemaVersion?': type('string'),
      type: type('string'),
    }),
  )
  .output(ExportSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource = os
  .route({
    method: 'GET',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}/source',
    description: 'Get the code binding source URI.',
    successDescription: 'Success',
  })
  .input(
    type({
      language: type('string'),
      registryName: type('string'),
      schemaName: type('string'),
      'schemaVersion?': type('string'),
    }),
  )
  .output(GetCodeBindingSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Discover = os
  .route({
    method: 'POST',
    path: '/v1/discover',
    description: 'Get the discovered schema that was generated based on sampled events.',
    successDescription: 'Success',
  })
  .input(
    type({
      Events: type(type(GetDiscoveredSchemaVersionItemInputSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
        ),
      Type: type("'OpenApi3' | 'JSONSchemaDraft4'").describe('The type of event.'),
    }),
  )
  .output(GetDiscoveredSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Registries = os
  .route({
    method: 'GET',
    path: '/v1/registries',
    description: 'List the registries.',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string'),
      'registryNamePrefix?': type('string'),
      'scope?': type('string'),
      'Limit?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListRegistriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions = os
  .route({
    method: 'GET',
    path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/versions',
    description: 'Provides a list of the schema versions and related information.',
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      schemaName: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string'),
      'Limit?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListSchemaVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RegistriesNameRegistryNameSchemas = os
  .route({
    method: 'GET',
    path: '/v1/registries/name/{registryName}/schemas',
    description: 'List the schemas.',
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string'),
      'schemaNamePrefix?': type('string'),
      'Limit?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RegistriesNameRegistryNameSchemasSearchKeywords = os
  .route({
    method: 'GET',
    path: '/v1/registries/name/{registryName}/schemas/search#keywords',
    description: 'Search the schemas',
    successDescription: 'Success',
  })
  .input(
    type({
      registryName: type('string'),
      keywords: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string'),
      'Limit?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(SearchSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DiscoverersIdDiscovererIdStart = os
  .route({
    method: 'POST',
    path: '/v1/discoverers/id/{discovererId}/start',
    description: 'Starts the discoverer',
    successDescription: 'Success',
  })
  .input(type({ discovererId: type('string') }))
  .output(StartDiscovererResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DiscoverersIdDiscovererIdStop = os
  .route({
    method: 'POST',
    path: '/v1/discoverers/id/{discovererId}/stop',
    description: 'Stops the discoverer',
    successDescription: 'Success',
  })
  .input(type({ discovererId: type('string') }))
  .output(StopDiscovererResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
