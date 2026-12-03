import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          discovererIdPrefix: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nextToken: Schema.optionalKey(Schema.String),
          sourceArnPrefix: Schema.optionalKey(Schema.String),
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDiscoverersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Discoverers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'A description for the discoverer.' }),
          ),
          SourceArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ).annotate({ description: 'The ARN of the event bus.' }),
          CrossAccount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Support discovery of schemas in events sent to the bus from another account. (default: true).',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Key-value pairs associated with a resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDiscovererResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registryName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeRegistryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RegistriesNameRegistryName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryName: Schema.String,
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description of the registry to update.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateRegistryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryName: Schema.String,
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'A description of the registry to be created.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Key-value pairs associated with a resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRegistryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registryName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryName: Schema.String,
          schemaName: Schema.String,
          schemaVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSchemaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryName: Schema.String,
          schemaName: Schema.String,
          ClientTokenId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'The ID of the client token.' }),
          ),
          Content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100000, {
                expected: 'a string of at most 100000 characters',
              }),
            ).annotate({ description: 'The source of the schema definition.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description of the schema.' }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['OpenApi3', 'JSONSchemaDraft4']).annotate({
              description: 'The schema type for the events schema.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryName: Schema.String,
          schemaName: Schema.String,
          Content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100000, {
              expected: 'a string of at most 100000 characters',
            }),
          ).annotate({ description: 'The source of the schema definition.' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'A description of the schema.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Key-value pairs associated with a resource.',
            }),
          ),
          Type: Schema.Literals(['OpenApi3', 'JSONSchemaDraft4']).annotate({
            description: 'The type of schema.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ registryName: Schema.String, schemaName: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DiscoverersIdDiscovererId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ discovererId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeDiscovererResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DiscoverersIdDiscovererId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          discovererId: Schema.String,
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description of the discoverer to update.' }),
          ),
          CrossAccount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Support discovery of schemas in events sent to the bus from another account. (default: true)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDiscovererResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DiscoverersIdDiscovererId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ discovererId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Policy: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ registryName: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GetResourcePolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Policy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryName: Schema.optionalKey(Schema.String),
          Policy: Schema.String.annotate({ description: 'The resource-based policy.' }),
          RevisionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The revision ID of the policy.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Policy: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ registryName: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryName: Schema.String,
          schemaName: Schema.String,
          schemaVersion: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String,
          registryName: Schema.String,
          schemaName: Schema.String,
          schemaVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeCodeBindingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String,
          registryName: Schema.String,
          schemaName: Schema.String,
          schemaVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutCodeBindingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryName: Schema.String,
          schemaName: Schema.String,
          schemaVersion: Schema.optionalKey(Schema.String),
          type: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportSchemaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String,
          registryName: Schema.String,
          schemaName: Schema.String,
          schemaVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCodeBindingSourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Discover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Events: Schema.Array(GetDiscoveredSchemaVersionItemInputSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({
              description:
                'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
            }),
          Type: Schema.Literals(['OpenApi3', 'JSONSchemaDraft4']).annotate({
            description: 'The type of event.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDiscoveredSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Registries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nextToken: Schema.optionalKey(Schema.String),
          registryNamePrefix: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRegistriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nextToken: Schema.optionalKey(Schema.String),
          registryName: Schema.String,
          schemaName: Schema.String,
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchemaVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nextToken: Schema.optionalKey(Schema.String),
          registryName: Schema.String,
          schemaNamePrefix: Schema.optionalKey(Schema.String),
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchemasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasSearchKeywords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keywords: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nextToken: Schema.optionalKey(Schema.String),
          registryName: Schema.String,
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchSchemasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiscoverersIdDiscovererIdStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ discovererId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StartDiscovererResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiscoverersIdDiscovererIdStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ discovererId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StopDiscovererResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
