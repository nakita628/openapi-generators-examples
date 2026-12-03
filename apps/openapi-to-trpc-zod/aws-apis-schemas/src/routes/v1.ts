import { initTRPC, TRPCError } from '@trpc/server'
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
      z.object({
        discovererIdPrefix: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        nextToken: z.string().exactOptional(),
        sourceArnPrefix: z.string().exactOptional(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDiscoverersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Discoverers: t.procedure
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
    .output(CreateDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryName: t.procedure
    .input(z.object({ registryName: z.string() }))
    .output(DescribeRegistryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RegistriesNameRegistryName: t.procedure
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
    .output(UpdateRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryName: t.procedure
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
    .output(CreateRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryName: t.procedure
    .input(z.object({ registryName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(
      z.object({
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
      }),
    )
    .output(DescribeSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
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
    .output(UpdateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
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
    .output(CreateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(z.object({ registryName: z.string(), schemaName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DiscoverersIdDiscovererId: t.procedure
    .input(z.object({ discovererId: z.string() }))
    .output(DescribeDiscovererResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DiscoverersIdDiscovererId: t.procedure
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
    .output(UpdateDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DiscoverersIdDiscovererId: t.procedure
    .input(z.object({ discovererId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Policy: t.procedure
    .input(z.object({ registryName: z.string().exactOptional() }))
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Policy: t.procedure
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
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Policy: t.procedure
    .input(z.object({ registryName: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion: t.procedure
    .input(
      z.object({ registryName: z.string(), schemaName: z.string(), schemaVersion: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: t.procedure
    .input(
      z.object({
        language: z.string(),
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
      }),
    )
    .output(DescribeCodeBindingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: t.procedure
    .input(
      z.object({
        language: z.string(),
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
      }),
    )
    .output(PutCodeBindingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType: t.procedure
    .input(
      z.object({
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
        type: z.string(),
      }),
    )
    .output(ExportSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource: t.procedure
    .input(
      z.object({
        language: z.string(),
        registryName: z.string(),
        schemaName: z.string(),
        schemaVersion: z.string().exactOptional(),
      }),
    )
    .output(GetCodeBindingSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Discover: t.procedure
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
    .output(GetDiscoveredSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Registries: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryNamePrefix: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRegistriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryName: z.string(),
        schemaName: z.string(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSchemaVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemas: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryName: z.string(),
        schemaNamePrefix: z.string().exactOptional(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasSearchKeywords: t.procedure
    .input(
      z.object({
        keywords: z.string(),
        limit: z.int().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryName: z.string(),
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(SearchSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiscoverersIdDiscovererIdStart: t.procedure
    .input(z.object({ discovererId: z.string() }))
    .output(StartDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiscoverersIdDiscovererIdStop: t.procedure
    .input(z.object({ discovererId: z.string() }))
    .output(StopDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
