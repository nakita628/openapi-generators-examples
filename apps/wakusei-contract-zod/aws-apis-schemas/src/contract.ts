import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        discovererIdPrefix: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        sourceArnPrefix: z.string().exactOptional(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'A description for the discoverer.' })
          .exactOptional(),
        SourceArn: z.string().min(20).max(1600).meta({ description: 'The ARN of the event bus.' }),
        CrossAccount: z
          .boolean()
          .meta({
            description:
              'Support discovery of schemas in events sent to the bus from another account. (default: true).',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Key-value pairs associated with a resource.' })
          .exactOptional(),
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
    .input(z.object({ registryName: z.string() }))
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
      z.object({
        registryName: z.string(),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'A description of the registry to be created.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Key-value pairs associated with a resource.' })
          .exactOptional(),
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
      z.object({
        registryName: z.string(),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'The description of the registry to update.' })
          .exactOptional(),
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
    .input(z.object({ registryName: z.string() })),
  getV1RegistriesNameRegistryNameSchemasNameSchemaName: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
      description: 'Retrieve the schema definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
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
      z.object({
        registryName: z.string(),
        schemaName: z.string(),
        Content: z
          .string()
          .min(1)
          .max(100000)
          .meta({ description: 'The source of the schema definition.' }),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'A description of the schema.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Key-value pairs associated with a resource.' })
          .exactOptional(),
        Type: z.enum(['OpenApi3', 'JSONSchemaDraft4']).meta({ description: 'The type of schema.' }),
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
      z.object({
        registryName: z.string(),
        schemaName: z.string(),
        ClientTokenId: z
          .string()
          .min(0)
          .max(36)
          .meta({ description: 'The ID of the client token.' })
          .exactOptional(),
        Content: z
          .string()
          .min(1)
          .max(100000)
          .meta({ description: 'The source of the schema definition.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'The description of the schema.' })
          .exactOptional(),
        Type: z
          .enum(['OpenApi3', 'JSONSchemaDraft4'])
          .meta({ description: 'The schema type for the events schema.' })
          .exactOptional(),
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
    .input(z.object({ registryName: z.string(), schemaName: z.string() })),
  getV1DiscoverersIdDiscovererId: oc
    .route({
      method: 'GET',
      path: '/v1/discoverers/id/{discovererId}',
      description: 'Describes the discoverer.',
      successDescription: 'Success',
    })
    .input(z.object({ discovererId: z.string() }))
    .output(DescribeDiscovererResponseSchema),
  putV1DiscoverersIdDiscovererId: oc
    .route({
      method: 'PUT',
      path: '/v1/discoverers/id/{discovererId}',
      description: 'Updates the discoverer',
      successDescription: 'Success',
    })
    .input(
      z.object({
        discovererId: z.string(),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'The description of the discoverer to update.' })
          .exactOptional(),
        CrossAccount: z
          .boolean()
          .meta({
            description:
              'Support discovery of schemas in events sent to the bus from another account. (default: true)',
          })
          .exactOptional(),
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
    .input(z.object({ discovererId: z.string() })),
  getV1Policy: oc
    .route({
      method: 'GET',
      path: '/v1/policy',
      description: 'Retrieves the resource-based policy attached to a given registry.',
      successDescription: 'Success',
    })
    .input(z.object({ registryName: z.string().exactOptional() }))
    .output(GetResourcePolicyResponseSchema),
  putV1Policy: oc
    .route({
      method: 'PUT',
      path: '/v1/policy',
      description: 'The name of the policy.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        registryName: z.string().exactOptional(),
        Policy: z.string().meta({ description: 'The resource-based policy.' }),
        RevisionId: z
          .string()
          .meta({ description: 'The revision ID of the policy.' })
          .exactOptional(),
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
    .input(z.object({ registryName: z.string().exactOptional() })),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion: oc
    .route({
      method: 'DELETE',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/version/{schemaVersion}',
      description: 'Delete the schema version definition',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({ registryName: z.string(), schemaName: z.string(), schemaVersion: z.string() }),
    ),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: oc
    .route({
      method: 'GET',
      path: '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
      description: 'Describe the code binding URI.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        language: z.string(),
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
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
      z.object({
        language: z.string(),
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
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
      z.object({
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
        type: z.string(),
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
      z.object({
        language: z.string(),
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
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
      z.object({
        Events: z
          .array(GetDiscoveredSchemaVersionItemInputSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
          }),
        Type: z.enum(['OpenApi3', 'JSONSchemaDraft4']).meta({ description: 'The type of event.' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        registryNamePrefix: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        registryName: z.string(),
        schemaName: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        registryName: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        schemaNamePrefix: z.string().exactOptional(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    .input(z.object({ 'resource-arn': z.string() }))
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
      z.object({
        'resource-arn': z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Key-value pairs associated with a resource.' }),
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
      z.object({
        registryName: z.string(),
        keywords: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    .input(z.object({ discovererId: z.string() }))
    .output(StartDiscovererResponseSchema),
  postV1DiscoverersIdDiscovererIdStop: oc
    .route({
      method: 'POST',
      path: '/v1/discoverers/id/{discovererId}/stop',
      description: 'Stops the discoverer',
      successDescription: 'Success',
    })
    .input(z.object({ discovererId: z.string() }))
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
      z.object({
        'resource-arn': z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    ),
}
