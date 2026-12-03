import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
  ListTagsForResourceResponseSchema,
  PutCodeBindingResponseSchema,
  PutResourcePolicyResponseSchema,
  SearchSchemasResponseSchema,
  StartDiscovererResponseSchema,
  StopDiscovererResponseSchema,
  StringSchema,
  UpdateDiscovererResponseSchema,
  UpdateRegistryResponseSchema,
  UpdateSchemaResponseSchema,
} from './components'

export const contract = {
  getV1Discoverers: oc
    .route({
      method: 'GET',
      path: '/v1/discoverers',
      description: 'List the discoverers.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        discovererIdPrefix: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        nextToken: v.optional(v.string()),
        sourceArnPrefix: v.optional(v.string()),
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDiscoverersResponseSchema),
  postV1Discoverers: oc
    .route({
      method: 'POST',
      path: '/v1/discoverers',
      description: 'Creates a discoverer.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('A description for the discoverer.'),
          ),
        ),
        SourceArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1600)),
          v.description('The ARN of the event bus.'),
        ),
        CrossAccount: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Support discovery of schemas in events sent to the bus from another account. (default: true).',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Key-value pairs associated with a resource.'),
          ),
        ),
      }),
    )
    .output(CreateDiscovererResponseSchema),
  getV1RegistriesNameRegistryName: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}',
      description: 'Describes the registry.',
      successDescription: 'Success',
    })
    .input(v.object({ registryName: v.string() }))
    .output(DescribeRegistryResponseSchema),
  postV1RegistriesNameRegistryName: oc
    .route({
      method: 'POST',
      path: '/v1/registries/name/{registryName}',
      description: 'Creates a registry.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('A description of the registry to be created.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Key-value pairs associated with a resource.'),
          ),
        ),
      }),
    )
    .output(CreateRegistryResponseSchema),
  putV1RegistriesNameRegistryName: oc
    .route({
      method: 'PUT',
      path: '/v1/registries/name/{registryName}',
      description: 'Updates a registry.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The description of the registry to update.'),
          ),
        ),
      }),
    )
    .output(UpdateRegistryResponseSchema),
  deleteV1RegistriesNameRegistryName: oc
    .route({
      method: 'DELETE',
      path: '/v1/registries/name/{registryName}',
      description: 'Deletes a Registry.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ registryName: v.string() })),
  getV1RegistriesNameRegistryNameSchemasNameSchemaName: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
      description: 'Retrieve the schema definition.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
      }),
    )
    .output(DescribeSchemaResponseSchema),
  postV1RegistriesNameRegistryNameSchemasNameSchemaName: oc
    .route({
      method: 'POST',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
      description:
        '<p>Creates a schema definition.</p> <note><p>Inactive schemas will be deleted after two years.</p></note>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        schemaName: v.string(),
        Content: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
          v.description('The source of the schema definition.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('A description of the schema.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Key-value pairs associated with a resource.'),
          ),
        ),
        Type: v.pipe(
          v.picklist(['OpenApi3', 'JSONSchemaDraft4']),
          v.description('The type of schema.'),
        ),
      }),
    )
    .output(CreateSchemaResponseSchema),
  putV1RegistriesNameRegistryNameSchemasNameSchemaName: oc
    .route({
      method: 'PUT',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
      description:
        '<p>Updates the schema definition</p> <note><p>Inactive schemas will be deleted after two years.</p></note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        schemaName: v.string(),
        ClientTokenId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(36)),
            v.description('The ID of the client token.'),
          ),
        ),
        Content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
            v.description('The source of the schema definition.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The description of the schema.'),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.picklist(['OpenApi3', 'JSONSchemaDraft4']),
            v.description('The schema type for the events schema.'),
          ),
        ),
      }),
    )
    .output(UpdateSchemaResponseSchema),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaName: oc
    .route({
      method: 'DELETE',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
      description: 'Delete a schema definition.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ registryName: v.string(), schemaName: v.string() })),
  getV1DiscoverersIdDiscovererId: oc
    .route({
      method: 'GET',
      path: '/v1/discoverers/id/{discovererId}',
      description: 'Describes the discoverer.',
      successDescription: 'Success',
    })
    .input(v.object({ discovererId: v.string() }))
    .output(DescribeDiscovererResponseSchema),
  putV1DiscoverersIdDiscovererId: oc
    .route({
      method: 'PUT',
      path: '/v1/discoverers/id/{discovererId}',
      description: 'Updates the discoverer',
      successDescription: 'Success',
    })
    .input(
      v.object({
        discovererId: v.string(),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The description of the discoverer to update.'),
          ),
        ),
        CrossAccount: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Support discovery of schemas in events sent to the bus from another account. (default: true)',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDiscovererResponseSchema),
  deleteV1DiscoverersIdDiscovererId: oc
    .route({
      method: 'DELETE',
      path: '/v1/discoverers/id/{discovererId}',
      description: 'Deletes a discoverer.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ discovererId: v.string() })),
  getV1Policy: oc
    .route({
      method: 'GET',
      path: '/v1/policy',
      description: 'Retrieves the resource-based policy attached to a given registry.',
      successDescription: 'Success',
    })
    .input(v.object({ registryName: v.optional(v.string()) }))
    .output(GetResourcePolicyResponseSchema),
  putV1Policy: oc
    .route({
      method: 'PUT',
      path: '/v1/policy',
      description: 'The name of the policy.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.optional(v.string()),
        Policy: v.pipe(v.string(), v.description('The resource-based policy.')),
        RevisionId: v.optional(v.pipe(v.string(), v.description('The revision ID of the policy.'))),
      }),
    )
    .output(PutResourcePolicyResponseSchema),
  deleteV1Policy: oc
    .route({
      method: 'DELETE',
      path: '/v1/policy',
      description: 'Delete the resource-based policy attached to the specified registry.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ registryName: v.optional(v.string()) })),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion: oc
    .route({
      method: 'DELETE',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/version/{schemaVersion}',
      description: 'Delete the schema version definition',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ registryName: v.string(), schemaName: v.string(), schemaVersion: v.string() }),
    ),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
      description: 'Describe the code binding URI.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        language: v.string(),
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
      }),
    )
    .output(DescribeCodeBindingResponseSchema),
  postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: oc
    .route({
      method: 'POST',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
      description: 'Put code binding URI',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        language: v.string(),
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
      }),
    )
    .output(PutCodeBindingResponseSchema),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/export#type',
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
        type: v.string(),
      }),
    )
    .output(ExportSchemaResponseSchema),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}/source',
      description: 'Get the code binding source URI.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        language: v.string(),
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
      }),
    )
    .output(GetCodeBindingSourceResponseSchema),
  postV1Discover: oc
    .route({
      method: 'POST',
      path: '/v1/discover',
      description: 'Get the discovered schema that was generated based on sampled events.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Events: v.pipe(
          v.pipe(
            v.array(GetDiscoveredSchemaVersionItemInputSchema),
            v.minLength(1),
            v.maxLength(10),
          ),
          v.description(
            'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
          ),
        ),
        Type: v.pipe(
          v.picklist(['OpenApi3', 'JSONSchemaDraft4']),
          v.description('The type of event.'),
        ),
      }),
    )
    .output(GetDiscoveredSchemaResponseSchema),
  getV1Registries: oc
    .route({
      method: 'GET',
      path: '/v1/registries',
      description: 'List the registries.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        nextToken: v.optional(v.string()),
        registryNamePrefix: v.optional(v.string()),
        scope: v.optional(v.string()),
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRegistriesResponseSchema),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/versions',
      description: 'Provides a list of the schema versions and related information.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        schemaName: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        nextToken: v.optional(v.string()),
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSchemaVersionsResponseSchema),
  getV1RegistriesNameRegistryNameSchemas: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas',
      description: 'List the schemas.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        nextToken: v.optional(v.string()),
        schemaNamePrefix: v.optional(v.string()),
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSchemasResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resource-arn}',
      description: 'Get tags for resource.',
      successDescription: 'Success',
    })
    .input(v.object({ 'resource-arn': v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resource-arn}',
      description: 'Add tags to a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'resource-arn': v.string(),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description('Key-value pairs associated with a resource.'),
        ),
      }),
    ),
  getV1RegistriesNameRegistryNameSchemasSearchKeywords: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas/search#keywords',
      description: 'Search the schemas',
      successDescription: 'Success',
    })
    .input(
      v.object({
        registryName: v.string(),
        keywords: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        nextToken: v.optional(v.string()),
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(SearchSchemasResponseSchema),
  postV1DiscoverersIdDiscovererIdStart: oc
    .route({
      method: 'POST',
      path: '/v1/discoverers/id/{discovererId}/start',
      description: 'Starts the discoverer',
      successDescription: 'Success',
    })
    .input(v.object({ discovererId: v.string() }))
    .output(StartDiscovererResponseSchema),
  postV1DiscoverersIdDiscovererIdStop: oc
    .route({
      method: 'POST',
      path: '/v1/discoverers/id/{discovererId}/stop',
      description: 'Stops the discoverer',
      successDescription: 'Success',
    })
    .input(v.object({ discovererId: v.string() }))
    .output(StopDiscovererResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resource-arn}#tagKeys',
      description: 'Removes tags from a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'resource-arn': v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    ),
}
