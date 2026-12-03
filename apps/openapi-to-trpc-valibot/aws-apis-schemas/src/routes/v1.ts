import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Discoverers: t.procedure
    .input(
      v.partial(
        v.object({
          discovererIdPrefix: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          nextToken: v.string(),
          sourceArnPrefix: v.string(),
          Limit: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListDiscoverersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Discoverers: t.procedure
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
    .output(CreateDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryName: t.procedure
    .input(v.object({ registryName: v.string() }))
    .output(DescribeRegistryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RegistriesNameRegistryName: t.procedure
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
    .output(UpdateRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryName: t.procedure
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
    .output(CreateRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryName: t.procedure
    .input(v.object({ registryName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(
      v.object({
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
      }),
    )
    .output(DescribeSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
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
    .output(UpdateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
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
    .output(CreateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(v.object({ registryName: v.string(), schemaName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DiscoverersIdDiscovererId: t.procedure
    .input(v.object({ discovererId: v.string() }))
    .output(DescribeDiscovererResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DiscoverersIdDiscovererId: t.procedure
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
    .output(UpdateDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DiscoverersIdDiscovererId: t.procedure
    .input(v.object({ discovererId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Policy: t.procedure
    .input(v.partial(v.object({ registryName: v.string() })))
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Policy: t.procedure
    .input(
      v.object({
        registryName: v.optional(v.string()),
        Policy: v.pipe(v.string(), v.description('The resource-based policy.')),
        RevisionId: v.optional(v.pipe(v.string(), v.description('The revision ID of the policy.'))),
      }),
    )
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Policy: t.procedure
    .input(v.partial(v.object({ registryName: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion: t.procedure
    .input(
      v.object({ registryName: v.string(), schemaName: v.string(), schemaVersion: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: t.procedure
    .input(
      v.object({
        language: v.string(),
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
      }),
    )
    .output(DescribeCodeBindingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: t.procedure
    .input(
      v.object({
        language: v.string(),
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
      }),
    )
    .output(PutCodeBindingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType: t.procedure
    .input(
      v.object({
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
        type: v.string(),
      }),
    )
    .output(ExportSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource: t.procedure
    .input(
      v.object({
        language: v.string(),
        registryName: v.string(),
        schemaName: v.string(),
        schemaVersion: v.optional(v.string()),
      }),
    )
    .output(GetCodeBindingSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Discover: t.procedure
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
    .output(GetDiscoveredSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Registries: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          nextToken: v.string(),
          registryNamePrefix: v.string(),
          scope: v.string(),
          Limit: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListRegistriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        nextToken: v.optional(v.string()),
        registryName: v.string(),
        schemaName: v.string(),
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSchemaVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemas: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        nextToken: v.optional(v.string()),
        registryName: v.string(),
        schemaNamePrefix: v.optional(v.string()),
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasSearchKeywords: t.procedure
    .input(
      v.object({
        keywords: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        nextToken: v.optional(v.string()),
        registryName: v.string(),
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(SearchSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiscoverersIdDiscovererIdStart: t.procedure
    .input(v.object({ discovererId: v.string() }))
    .output(StartDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiscoverersIdDiscovererIdStop: t.procedure
    .input(v.object({ discovererId: v.string() }))
    .output(StopDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
