import * as z from 'zod'

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const DiscovererStateSchema = z.enum(['STARTED', 'STOPPED'])

export type DiscovererStateSchema = z.infer<typeof DiscovererStateSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const TagsSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: 'Key-value pairs associated with a resource.' })

export type TagsSchema = z.infer<typeof TagsSchema>

export const CreateDiscovererResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the discoverer.' }))
    .exactOptional(),
  DiscovererArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the discoverer.' }))
    .exactOptional(),
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The Status if the discoverer will discover schemas from events sent from another account.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
})

export type CreateDiscovererResponseSchema = z.infer<typeof CreateDiscovererResponseSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorExceptionSchema = z.infer<typeof InternalServerErrorExceptionSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedExceptionSchema = z.infer<typeof UnauthorizedExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenExceptionSchema = z.infer<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableExceptionSchema = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const CreateRegistryResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the registry.' }))
    .exactOptional(),
  RegistryArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the registry.' }))
    .exactOptional(),
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the registry.' }))
    .exactOptional(),
})

export type CreateRegistryResponseSchema = z.infer<typeof CreateRegistryResponseSchema>

export const TimestampIso8601Schema = z.iso.datetime({ offset: true })

export type TimestampIso8601Schema = z.infer<typeof TimestampIso8601Schema>

export const CreateSchemaResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the schema.' }))
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that schema was modified.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  Type: z
    .intersection(StringSchema, z.any().meta({ description: 'The type of the schema.' }))
    .exactOptional(),
  VersionCreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date the schema version was created.' }),
    )
    .exactOptional(),
})

export type CreateSchemaResponseSchema = z.infer<typeof CreateSchemaResponseSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundExceptionSchema = z.infer<typeof NotFoundExceptionSchema>

export const CodeGenerationStatusSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
])

export type CodeGenerationStatusSchema = z.infer<typeof CodeGenerationStatusSchema>

export const DescribeCodeBindingResponseSchema = z.object({
  CreationDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The time and date that the code binding was created.' }),
    )
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that code bindings were modified.' }),
    )
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema.' }))
    .exactOptional(),
  Status: z
    .intersection(
      CodeGenerationStatusSchema,
      z.any().meta({ description: 'The current status of code binding generation.' }),
    )
    .exactOptional(),
})

export type DescribeCodeBindingResponseSchema = z.infer<typeof DescribeCodeBindingResponseSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsExceptionSchema = z.infer<typeof TooManyRequestsExceptionSchema>

export const DescribeDiscovererResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the discoverer.' }))
    .exactOptional(),
  DiscovererArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the discoverer.' }))
    .exactOptional(),
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The Status if the discoverer will discover schemas from events sent from another account.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
})

export type DescribeDiscovererResponseSchema = z.infer<typeof DescribeDiscovererResponseSchema>

export const DescribeRegistryResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the registry.' }))
    .exactOptional(),
  RegistryArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the registry.' }))
    .exactOptional(),
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the registry.' }))
    .exactOptional(),
})

export type DescribeRegistryResponseSchema = z.infer<typeof DescribeRegistryResponseSchema>

export const DescribeSchemaResponseSchema = z.object({
  Content: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The source of the schema definition.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the schema.' }))
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that schema was modified.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
  Type: z
    .intersection(StringSchema, z.any().meta({ description: 'The type of the schema.' }))
    .exactOptional(),
  VersionCreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date the schema version was created.' }),
    )
    .exactOptional(),
})

export type DescribeSchemaResponseSchema = z.infer<typeof DescribeSchemaResponseSchema>

export const ExportSchemaResponseSchema = z.object({
  Content: StringSchema.exactOptional(),
  SchemaArn: StringSchema.exactOptional(),
  SchemaName: StringSchema.exactOptional(),
  SchemaVersion: StringSchema.exactOptional(),
  Type: StringSchema.exactOptional(),
})

export type ExportSchemaResponseSchema = z.infer<typeof ExportSchemaResponseSchema>

export const BodySchema = z.string()

export type BodySchema = z.infer<typeof BodySchema>

export const GetCodeBindingSourceResponseSchema = z.object({ Body: BodySchema.exactOptional() })

export type GetCodeBindingSourceResponseSchema = z.infer<typeof GetCodeBindingSourceResponseSchema>

export const GetDiscoveredSchemaResponseSchema = z.object({
  Content: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The source of the schema definition.' }),
    )
    .exactOptional(),
})

export type GetDiscoveredSchemaResponseSchema = z.infer<typeof GetDiscoveredSchemaResponseSchema>

export const GetDiscoveredSchemaVersionItemInputSchema = z.string().min(1).max(100000)

export type GetDiscoveredSchemaVersionItemInputSchema = z.infer<
  typeof GetDiscoveredSchemaVersionItemInputSchema
>

export const GetResourcePolicyResponseSchema = z.object({
  Policy: z
    .intersection(StringSchema, z.any().meta({ description: 'The resource-based policy.' }))
    .exactOptional(),
  RevisionId: z
    .intersection(StringSchema, z.any().meta({ description: 'The revision ID.' }))
    .exactOptional(),
})

export type GetResourcePolicyResponseSchema = z.infer<typeof GetResourcePolicyResponseSchema>

export const DiscovererSummarySchema = z.object({
  DiscovererArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the discoverer.' }))
    .exactOptional(),
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The Status if the discoverer will discover schemas from events sent from another account.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
})

export type DiscovererSummarySchema = z.infer<typeof DiscovererSummarySchema>

export const ListOfDiscovererSummarySchema = z.array(DiscovererSummarySchema)

export type ListOfDiscovererSummarySchema = z.infer<typeof ListOfDiscovererSummarySchema>

export const ListDiscoverersResponseSchema = z.object({
  Discoverers: z
    .intersection(
      ListOfDiscovererSummarySchema,
      z.any().meta({ description: 'An array of DiscovererSummary information.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
})

export type ListDiscoverersResponseSchema = z.infer<typeof ListDiscoverersResponseSchema>

export const RegistrySummarySchema = z.object({
  RegistryArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the registry.' }))
    .exactOptional(),
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the registry.' }))
    .exactOptional(),
})

export type RegistrySummarySchema = z.infer<typeof RegistrySummarySchema>

export const ListOfRegistrySummarySchema = z.array(RegistrySummarySchema)

export type ListOfRegistrySummarySchema = z.infer<typeof ListOfRegistrySummarySchema>

export const ListRegistriesResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
  Registries: z
    .intersection(
      ListOfRegistrySummarySchema,
      z.any().meta({ description: 'An array of registry summaries.' }),
    )
    .exactOptional(),
})

export type ListRegistriesResponseSchema = z.infer<typeof ListRegistriesResponseSchema>

export const TypeSchema = z.enum(['OpenApi3', 'JSONSchemaDraft4'])

export type TypeSchema = z.infer<typeof TypeSchema>

export const SchemaVersionSummarySchema = z.object({
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema version.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema.' }))
    .exactOptional(),
  Type: z
    .intersection(TypeSchema, z.any().meta({ description: 'The type of schema.' }))
    .exactOptional(),
})

export type SchemaVersionSummarySchema = z.infer<typeof SchemaVersionSummarySchema>

export const ListOfSchemaVersionSummarySchema = z.array(SchemaVersionSummarySchema)

export type ListOfSchemaVersionSummarySchema = z.infer<typeof ListOfSchemaVersionSummarySchema>

export const ListSchemaVersionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
  SchemaVersions: z
    .intersection(
      ListOfSchemaVersionSummarySchema,
      z.any().meta({ description: 'An array of schema version summaries.' }),
    )
    .exactOptional(),
})

export type ListSchemaVersionsResponseSchema = z.infer<typeof ListSchemaVersionsResponseSchema>

export const LongSchema = z.int()

export type LongSchema = z.infer<typeof LongSchema>

export const SchemaSummarySchema = z
  .object({
    LastModified: z
      .intersection(
        TimestampIso8601Schema,
        z.any().meta({ description: 'The date and time that schema was modified.' }),
      )
      .exactOptional(),
    SchemaArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
      .exactOptional(),
    SchemaName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the schema.' }))
      .exactOptional(),
    VersionCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of versions available for the schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of schema details.' })

export type SchemaSummarySchema = z.infer<typeof SchemaSummarySchema>

export const ListOfSchemaSummarySchema = z.array(SchemaSummarySchema)

export type ListOfSchemaSummarySchema = z.infer<typeof ListOfSchemaSummarySchema>

export const ListSchemasResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
  Schemas: z
    .intersection(
      ListOfSchemaSummarySchema,
      z.any().meta({ description: 'An array of schema summaries.' }),
    )
    .exactOptional(),
})

export type ListSchemasResponseSchema = z.infer<typeof ListSchemasResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutCodeBindingResponseSchema = z.object({
  CreationDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The time and date that the code binding was created.' }),
    )
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that code bindings were modified.' }),
    )
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema.' }))
    .exactOptional(),
  Status: z
    .intersection(
      CodeGenerationStatusSchema,
      z.any().meta({ description: 'The current status of code binding generation.' }),
    )
    .exactOptional(),
})

export type PutCodeBindingResponseSchema = z.infer<typeof PutCodeBindingResponseSchema>

export const GoneExceptionSchema = z.any()

export type GoneExceptionSchema = z.infer<typeof GoneExceptionSchema>

export const PutResourcePolicyResponseSchema = z.object({
  Policy: z
    .intersection(StringSchema, z.any().meta({ description: 'The resource-based policy.' }))
    .exactOptional(),
  RevisionId: z
    .intersection(StringSchema, z.any().meta({ description: 'The revision ID of the policy.' }))
    .exactOptional(),
})

export type PutResourcePolicyResponseSchema = z.infer<typeof PutResourcePolicyResponseSchema>

export const PreconditionFailedExceptionSchema = z.any()

export type PreconditionFailedExceptionSchema = z.infer<typeof PreconditionFailedExceptionSchema>

export const SearchSchemaVersionSummarySchema = z.object({
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date the schema version was created.' }),
    )
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema' }))
    .exactOptional(),
  Type: z
    .intersection(TypeSchema, z.any().meta({ description: 'The type of schema.' }))
    .exactOptional(),
})

export type SearchSchemaVersionSummarySchema = z.infer<typeof SearchSchemaVersionSummarySchema>

export const ListOfSearchSchemaVersionSummarySchema = z.array(SearchSchemaVersionSummarySchema)

export type ListOfSearchSchemaVersionSummarySchema = z.infer<
  typeof ListOfSearchSchemaVersionSummarySchema
>

export const SearchSchemaSummarySchema = z.object({
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersions: z
    .intersection(
      ListOfSearchSchemaVersionSummarySchema,
      z.any().meta({ description: 'An array of schema version summaries.' }),
    )
    .exactOptional(),
})

export type SearchSchemaSummarySchema = z.infer<typeof SearchSchemaSummarySchema>

export const ListOfSearchSchemaSummarySchema = z.array(SearchSchemaSummarySchema)

export type ListOfSearchSchemaSummarySchema = z.infer<typeof ListOfSearchSchemaSummarySchema>

export const SearchSchemasResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
  Schemas: z
    .intersection(
      ListOfSearchSchemaSummarySchema,
      z.any().meta({ description: 'An array of SearchSchemaSummary information.' }),
    )
    .exactOptional(),
})

export type SearchSchemasResponseSchema = z.infer<typeof SearchSchemasResponseSchema>

export const StartDiscovererResponseSchema = z.object({
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
})

export type StartDiscovererResponseSchema = z.infer<typeof StartDiscovererResponseSchema>

export const StopDiscovererResponseSchema = z.object({
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
})

export type StopDiscovererResponseSchema = z.infer<typeof StopDiscovererResponseSchema>

export const UpdateDiscovererResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the discoverer.' }))
    .exactOptional(),
  DiscovererArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the discoverer.' }))
    .exactOptional(),
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The Status if the discoverer will discover schemas from events sent from another account.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
})

export type UpdateDiscovererResponseSchema = z.infer<typeof UpdateDiscovererResponseSchema>

export const UpdateRegistryResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the registry.' }))
    .exactOptional(),
  RegistryArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the registry.' }))
    .exactOptional(),
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the registry.' }))
    .exactOptional(),
})

export type UpdateRegistryResponseSchema = z.infer<typeof UpdateRegistryResponseSchema>

export const UpdateSchemaResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the schema.' }))
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that schema was modified.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  Type: z
    .intersection(StringSchema, z.any().meta({ description: 'The type of the schema.' }))
    .exactOptional(),
  VersionCreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date the schema version was created.' }),
    )
    .exactOptional(),
})

export type UpdateSchemaResponseSchema = z.infer<typeof UpdateSchemaResponseSchema>

export const StringMin0Max256Schema = z.string().min(0).max(256)

export type StringMin0Max256Schema = z.infer<typeof StringMin0Max256Schema>

export const StringMin20Max1600Schema = z.string().min(20).max(1600)

export type StringMin20Max1600Schema = z.infer<typeof StringMin20Max1600Schema>

export const CreateDiscovererRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringMin0Max256Schema,
        z.any().meta({ description: 'A description for the discoverer.' }),
      )
      .exactOptional(),
    SourceArn: z.intersection(
      StringMin20Max1600Schema,
      z.any().meta({ description: 'The ARN of the event bus.' }),
    ),
    CrossAccount: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Support discovery of schemas in events sent to the bus from another account. (default: true).',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
      .exactOptional(),
  })
  .meta({ description: '' })

export type CreateDiscovererRequestSchema = z.infer<typeof CreateDiscovererRequestSchema>

export const CreateRegistryRequestSchema = z.object({
  Description: z
    .intersection(
      StringMin0Max256Schema,
      z.any().meta({ description: 'A description of the registry to be created.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags to associate with the registry.' }))
    .exactOptional(),
})

export type CreateRegistryRequestSchema = z.infer<typeof CreateRegistryRequestSchema>

export const StringMin1Max100000Schema = z.string().min(1).max(100000)

export type StringMin1Max100000Schema = z.infer<typeof StringMin1Max100000Schema>

export const CreateSchemaRequestSchema = z.object({
  Content: z.intersection(
    StringMin1Max100000Schema,
    z.any().meta({ description: 'The source of the schema definition.' }),
  ),
  Description: z
    .intersection(
      StringMin0Max256Schema,
      z.any().meta({ description: 'A description of the schema.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the schema.' }))
    .exactOptional(),
  Type: z.intersection(TypeSchema, z.any().meta({ description: 'The type of schema.' })),
})

export type CreateSchemaRequestSchema = z.infer<typeof CreateSchemaRequestSchema>

export const DeleteDiscovererRequestSchema = z.object({})

export type DeleteDiscovererRequestSchema = z.infer<typeof DeleteDiscovererRequestSchema>

export const DeleteRegistryRequestSchema = z.object({})

export type DeleteRegistryRequestSchema = z.infer<typeof DeleteRegistryRequestSchema>

export const DeleteResourcePolicyRequestSchema = z.object({})

export type DeleteResourcePolicyRequestSchema = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSchemaRequestSchema = z.object({})

export type DeleteSchemaRequestSchema = z.infer<typeof DeleteSchemaRequestSchema>

export const DeleteSchemaVersionRequestSchema = z.object({})

export type DeleteSchemaVersionRequestSchema = z.infer<typeof DeleteSchemaVersionRequestSchema>

export const DescribeCodeBindingRequestSchema = z.object({})

export type DescribeCodeBindingRequestSchema = z.infer<typeof DescribeCodeBindingRequestSchema>

export const DescribeDiscovererRequestSchema = z.object({})

export type DescribeDiscovererRequestSchema = z.infer<typeof DescribeDiscovererRequestSchema>

export const DescribeRegistryRequestSchema = z.object({})

export type DescribeRegistryRequestSchema = z.infer<typeof DescribeRegistryRequestSchema>

export const DescribeSchemaRequestSchema = z.object({})

export type DescribeSchemaRequestSchema = z.infer<typeof DescribeSchemaRequestSchema>

export const ExportSchemaRequestSchema = z.object({})

export type ExportSchemaRequestSchema = z.infer<typeof ExportSchemaRequestSchema>

export const GetCodeBindingSourceRequestSchema = z.object({})

export type GetCodeBindingSourceRequestSchema = z.infer<typeof GetCodeBindingSourceRequestSchema>

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = z
  .array(GetDiscoveredSchemaVersionItemInputSchema)
  .min(1)
  .max(10)

export type ListOfGetDiscoveredSchemaVersionItemInputSchema = z.infer<
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema
>

export const GetDiscoveredSchemaRequestSchema = z.object({
  Events: z.intersection(
    ListOfGetDiscoveredSchemaVersionItemInputSchema,
    z
      .any()
      .meta({
        description:
          'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
      }),
  ),
  Type: z.intersection(TypeSchema, z.any().meta({ description: 'The type of event.' })),
})

export type GetDiscoveredSchemaRequestSchema = z.infer<typeof GetDiscoveredSchemaRequestSchema>

export const GetResourcePolicyRequestSchema = z.object({})

export type GetResourcePolicyRequestSchema = z.infer<typeof GetResourcePolicyRequestSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const ListDiscoverersRequestSchema = z.object({})

export type ListDiscoverersRequestSchema = z.infer<typeof ListDiscoverersRequestSchema>

export const ListRegistriesRequestSchema = z.object({})

export type ListRegistriesRequestSchema = z.infer<typeof ListRegistriesRequestSchema>

export const ListSchemaVersionsRequestSchema = z.object({})

export type ListSchemaVersionsRequestSchema = z.infer<typeof ListSchemaVersionsRequestSchema>

export const ListSchemasRequestSchema = z.object({})

export type ListSchemasRequestSchema = z.infer<typeof ListSchemasRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutCodeBindingRequestSchema = z.object({})

export type PutCodeBindingRequestSchema = z.infer<typeof PutCodeBindingRequestSchema>

export const PutResourcePolicyRequestSchema = z
  .object({
    Policy: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The resource-based policy.' }),
    ),
    RevisionId: z
      .intersection(StringSchema, z.any().meta({ description: 'The revision ID of the policy.' }))
      .exactOptional(),
  })
  .meta({ description: 'The name of the policy.' })

export type PutResourcePolicyRequestSchema = z.infer<typeof PutResourcePolicyRequestSchema>

export const SearchSchemasRequestSchema = z.object({})

export type SearchSchemasRequestSchema = z.infer<typeof SearchSchemasRequestSchema>

export const StartDiscovererRequestSchema = z.object({})

export type StartDiscovererRequestSchema = z.infer<typeof StartDiscovererRequestSchema>

export const StopDiscovererRequestSchema = z.object({})

export type StopDiscovererRequestSchema = z.infer<typeof StopDiscovererRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagsSchema,
      z.any().meta({ description: 'Tags associated with the resource.' }),
    ),
  })
  .meta({ description: '' })

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfStringSchema = z.infer<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDiscovererRequestSchema = z.object({
  Description: z
    .intersection(
      StringMin0Max256Schema,
      z.any().meta({ description: 'The description of the discoverer to update.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Support discovery of schemas in events sent to the bus from another account. (default: true)',
        }),
    )
    .exactOptional(),
})

export type UpdateDiscovererRequestSchema = z.infer<typeof UpdateDiscovererRequestSchema>

export const UpdateRegistryRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringMin0Max256Schema,
        z.any().meta({ description: 'The description of the registry to update.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates the registry.' })

export type UpdateRegistryRequestSchema = z.infer<typeof UpdateRegistryRequestSchema>

export const StringMin0Max36Schema = z.string().min(0).max(36)

export type StringMin0Max36Schema = z.infer<typeof StringMin0Max36Schema>

export const UpdateSchemaRequestSchema = z.object({
  ClientTokenId: z
    .intersection(
      StringMin0Max36Schema,
      z.any().meta({ description: 'The ID of the client token.' }),
    )
    .exactOptional(),
  Content: z
    .intersection(
      StringMin1Max100000Schema,
      z.any().meta({ description: 'The source of the schema definition.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringMin0Max256Schema,
      z.any().meta({ description: 'The description of the schema.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      TypeSchema,
      z.any().meta({ description: 'The schema type for the events schema.' }),
    )
    .exactOptional(),
})

export type UpdateSchemaRequestSchema = z.infer<typeof UpdateSchemaRequestSchema>
