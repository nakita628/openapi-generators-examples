import * as v from 'valibot'

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const DiscovererStateSchema = v.picklist(['STARTED', 'STOPPED'])

export type DiscovererStateSchema = v.InferOutput<typeof DiscovererStateSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const TagsSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.description('Key-value pairs associated with a resource.'),
)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const CreateDiscovererResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the discoverer.')),
    ]),
    DiscovererArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the discoverer.')),
    ]),
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Status if the discoverer will discover schemas from events sent from another account.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
)

export type CreateDiscovererResponseSchema = v.InferOutput<typeof CreateDiscovererResponseSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestExceptionSchema = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorExceptionSchema = v.InferOutput<
  typeof InternalServerErrorExceptionSchema
>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedExceptionSchema = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenExceptionSchema = v.InferOutput<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableExceptionSchema = v.InferOutput<
  typeof ServiceUnavailableExceptionSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const CreateRegistryResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the registry.')),
    ]),
    RegistryArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the registry.')),
    ]),
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the registry.')),
    ]),
  }),
)

export type CreateRegistryResponseSchema = v.InferOutput<typeof CreateRegistryResponseSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601Schema = v.InferOutput<typeof TimestampIso8601Schema>

export const CreateSchemaResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the schema.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that schema was modified.')),
    ]),
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema')),
    ]),
    Tags: v.intersect([TagsSchema, v.any()]),
    Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of the schema.'))]),
    VersionCreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date the schema version was created.')),
    ]),
  }),
)

export type CreateSchemaResponseSchema = v.InferOutput<typeof CreateSchemaResponseSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundExceptionSchema = v.InferOutput<typeof NotFoundExceptionSchema>

export const CodeGenerationStatusSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
])

export type CodeGenerationStatusSchema = v.InferOutput<typeof CodeGenerationStatusSchema>

export const DescribeCodeBindingResponseSchema = v.partial(
  v.object({
    CreationDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The time and date that the code binding was created.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that code bindings were modified.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema.')),
    ]),
    Status: v.intersect([
      CodeGenerationStatusSchema,
      v.pipe(v.any(), v.description('The current status of code binding generation.')),
    ]),
  }),
)

export type DescribeCodeBindingResponseSchema = v.InferOutput<
  typeof DescribeCodeBindingResponseSchema
>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsExceptionSchema = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const DescribeDiscovererResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the discoverer.')),
    ]),
    DiscovererArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the discoverer.')),
    ]),
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Status if the discoverer will discover schemas from events sent from another account.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
)

export type DescribeDiscovererResponseSchema = v.InferOutput<
  typeof DescribeDiscovererResponseSchema
>

export const DescribeRegistryResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the registry.')),
    ]),
    RegistryArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the registry.')),
    ]),
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the registry.')),
    ]),
  }),
)

export type DescribeRegistryResponseSchema = v.InferOutput<typeof DescribeRegistryResponseSchema>

export const DescribeSchemaResponseSchema = v.partial(
  v.object({
    Content: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The source of the schema definition.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the schema.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that schema was modified.')),
    ]),
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
    Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of the schema.'))]),
    VersionCreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date the schema version was created.')),
    ]),
  }),
)

export type DescribeSchemaResponseSchema = v.InferOutput<typeof DescribeSchemaResponseSchema>

export const ExportSchemaResponseSchema = v.partial(
  v.object({
    Content: StringSchema,
    SchemaArn: StringSchema,
    SchemaName: StringSchema,
    SchemaVersion: StringSchema,
    Type: StringSchema,
  }),
)

export type ExportSchemaResponseSchema = v.InferOutput<typeof ExportSchemaResponseSchema>

export const BodySchema = v.string()

export type BodySchema = v.InferOutput<typeof BodySchema>

export const GetCodeBindingSourceResponseSchema = v.partial(v.object({ Body: BodySchema }))

export type GetCodeBindingSourceResponseSchema = v.InferOutput<
  typeof GetCodeBindingSourceResponseSchema
>

export const GetDiscoveredSchemaResponseSchema = v.partial(
  v.object({
    Content: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The source of the schema definition.')),
    ]),
  }),
)

export type GetDiscoveredSchemaResponseSchema = v.InferOutput<
  typeof GetDiscoveredSchemaResponseSchema
>

export const GetDiscoveredSchemaVersionItemInputSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100000),
)

export type GetDiscoveredSchemaVersionItemInputSchema = v.InferOutput<
  typeof GetDiscoveredSchemaVersionItemInputSchema
>

export const GetResourcePolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The resource-based policy.')),
    ]),
    RevisionId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The revision ID.'))]),
  }),
)

export type GetResourcePolicyResponseSchema = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const DiscovererSummarySchema = v.partial(
  v.object({
    DiscovererArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the discoverer.')),
    ]),
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Status if the discoverer will discover schemas from events sent from another account.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
)

export type DiscovererSummarySchema = v.InferOutput<typeof DiscovererSummarySchema>

export const ListOfDiscovererSummarySchema = v.array(DiscovererSummarySchema)

export type ListOfDiscovererSummarySchema = v.InferOutput<typeof ListOfDiscovererSummarySchema>

export const ListDiscoverersResponseSchema = v.partial(
  v.object({
    Discoverers: v.intersect([
      ListOfDiscovererSummarySchema,
      v.pipe(v.any(), v.description('An array of DiscovererSummary information.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
  }),
)

export type ListDiscoverersResponseSchema = v.InferOutput<typeof ListDiscoverersResponseSchema>

export const RegistrySummarySchema = v.partial(
  v.object({
    RegistryArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the registry.')),
    ]),
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the registry.')),
    ]),
  }),
)

export type RegistrySummarySchema = v.InferOutput<typeof RegistrySummarySchema>

export const ListOfRegistrySummarySchema = v.array(RegistrySummarySchema)

export type ListOfRegistrySummarySchema = v.InferOutput<typeof ListOfRegistrySummarySchema>

export const ListRegistriesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
    Registries: v.intersect([
      ListOfRegistrySummarySchema,
      v.pipe(v.any(), v.description('An array of registry summaries.')),
    ]),
  }),
)

export type ListRegistriesResponseSchema = v.InferOutput<typeof ListRegistriesResponseSchema>

export const TypeSchema = v.picklist(['OpenApi3', 'JSONSchemaDraft4'])

export type TypeSchema = v.InferOutput<typeof TypeSchema>

export const SchemaVersionSummarySchema = v.partial(
  v.object({
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema version.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema.')),
    ]),
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of schema.'))]),
  }),
)

export type SchemaVersionSummarySchema = v.InferOutput<typeof SchemaVersionSummarySchema>

export const ListOfSchemaVersionSummarySchema = v.array(SchemaVersionSummarySchema)

export type ListOfSchemaVersionSummarySchema = v.InferOutput<
  typeof ListOfSchemaVersionSummarySchema
>

export const ListSchemaVersionsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
    SchemaVersions: v.intersect([
      ListOfSchemaVersionSummarySchema,
      v.pipe(v.any(), v.description('An array of schema version summaries.')),
    ]),
  }),
)

export type ListSchemaVersionsResponseSchema = v.InferOutput<
  typeof ListSchemaVersionsResponseSchema
>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const SchemaSummarySchema = v.pipe(
  v.partial(
    v.object({
      LastModified: v.intersect([
        TimestampIso8601Schema,
        v.pipe(v.any(), v.description('The date and time that schema was modified.')),
      ]),
      SchemaArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the schema.')),
      ]),
      SchemaName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the schema.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tags associated with the schema.')),
      ]),
      VersionCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of versions available for the schema.')),
      ]),
    }),
  ),
  v.description('A summary of schema details.'),
)

export type SchemaSummarySchema = v.InferOutput<typeof SchemaSummarySchema>

export const ListOfSchemaSummarySchema = v.array(SchemaSummarySchema)

export type ListOfSchemaSummarySchema = v.InferOutput<typeof ListOfSchemaSummarySchema>

export const ListSchemasResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
    Schemas: v.intersect([
      ListOfSchemaSummarySchema,
      v.pipe(v.any(), v.description('An array of schema summaries.')),
    ]),
  }),
)

export type ListSchemasResponseSchema = v.InferOutput<typeof ListSchemasResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({ Tags: v.intersect([TagsSchema, v.any()]) }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const PutCodeBindingResponseSchema = v.partial(
  v.object({
    CreationDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The time and date that the code binding was created.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that code bindings were modified.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema.')),
    ]),
    Status: v.intersect([
      CodeGenerationStatusSchema,
      v.pipe(v.any(), v.description('The current status of code binding generation.')),
    ]),
  }),
)

export type PutCodeBindingResponseSchema = v.InferOutput<typeof PutCodeBindingResponseSchema>

export const GoneExceptionSchema = v.any()

export type GoneExceptionSchema = v.InferOutput<typeof GoneExceptionSchema>

export const PutResourcePolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The resource-based policy.')),
    ]),
    RevisionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The revision ID of the policy.')),
    ]),
  }),
)

export type PutResourcePolicyResponseSchema = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PreconditionFailedExceptionSchema = v.any()

export type PreconditionFailedExceptionSchema = v.InferOutput<
  typeof PreconditionFailedExceptionSchema
>

export const SearchSchemaVersionSummarySchema = v.partial(
  v.object({
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date the schema version was created.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema')),
    ]),
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of schema.'))]),
  }),
)

export type SearchSchemaVersionSummarySchema = v.InferOutput<
  typeof SearchSchemaVersionSummarySchema
>

export const ListOfSearchSchemaVersionSummarySchema = v.array(SearchSchemaVersionSummarySchema)

export type ListOfSearchSchemaVersionSummarySchema = v.InferOutput<
  typeof ListOfSearchSchemaVersionSummarySchema
>

export const SearchSchemaSummarySchema = v.partial(
  v.object({
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersions: v.intersect([
      ListOfSearchSchemaVersionSummarySchema,
      v.pipe(v.any(), v.description('An array of schema version summaries.')),
    ]),
  }),
)

export type SearchSchemaSummarySchema = v.InferOutput<typeof SearchSchemaSummarySchema>

export const ListOfSearchSchemaSummarySchema = v.array(SearchSchemaSummarySchema)

export type ListOfSearchSchemaSummarySchema = v.InferOutput<typeof ListOfSearchSchemaSummarySchema>

export const SearchSchemasResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
    Schemas: v.intersect([
      ListOfSearchSchemaSummarySchema,
      v.pipe(v.any(), v.description('An array of SearchSchemaSummary information.')),
    ]),
  }),
)

export type SearchSchemasResponseSchema = v.InferOutput<typeof SearchSchemasResponseSchema>

export const StartDiscovererResponseSchema = v.partial(
  v.object({
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
  }),
)

export type StartDiscovererResponseSchema = v.InferOutput<typeof StartDiscovererResponseSchema>

export const StopDiscovererResponseSchema = v.partial(
  v.object({
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
  }),
)

export type StopDiscovererResponseSchema = v.InferOutput<typeof StopDiscovererResponseSchema>

export const UpdateDiscovererResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the discoverer.')),
    ]),
    DiscovererArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the discoverer.')),
    ]),
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Status if the discoverer will discover schemas from events sent from another account.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
)

export type UpdateDiscovererResponseSchema = v.InferOutput<typeof UpdateDiscovererResponseSchema>

export const UpdateRegistryResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the registry.')),
    ]),
    RegistryArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the registry.')),
    ]),
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the registry.')),
    ]),
  }),
)

export type UpdateRegistryResponseSchema = v.InferOutput<typeof UpdateRegistryResponseSchema>

export const UpdateSchemaResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the schema.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that schema was modified.')),
    ]),
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema')),
    ]),
    Tags: v.intersect([TagsSchema, v.any()]),
    Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of the schema.'))]),
    VersionCreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date the schema version was created.')),
    ]),
  }),
)

export type UpdateSchemaResponseSchema = v.InferOutput<typeof UpdateSchemaResponseSchema>

export const StringMin0Max256Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type StringMin0Max256Schema = v.InferOutput<typeof StringMin0Max256Schema>

export const StringMin20Max1600Schema = v.pipe(
  v.string(),
  v.minCodePoints(20),
  v.maxCodePoints(1600),
)

export type StringMin20Max1600Schema = v.InferOutput<typeof StringMin20Max1600Schema>

export const CreateDiscovererRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        StringMin0Max256Schema,
        v.pipe(v.any(), v.description('A description for the discoverer.')),
      ]),
    ),
    SourceArn: v.intersect([
      StringMin20Max1600Schema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    CrossAccount: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Support discovery of schemas in events sent to the bus from another account. (default: true).',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tags associated with the resource.')),
      ]),
    ),
  }),
  v.description(''),
)

export type CreateDiscovererRequestSchema = v.InferOutput<typeof CreateDiscovererRequestSchema>

export const CreateRegistryRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringMin0Max256Schema,
      v.pipe(v.any(), v.description('A description of the registry to be created.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags to associate with the registry.')),
    ]),
  }),
)

export type CreateRegistryRequestSchema = v.InferOutput<typeof CreateRegistryRequestSchema>

export const StringMin1Max100000Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100000),
)

export type StringMin1Max100000Schema = v.InferOutput<typeof StringMin1Max100000Schema>

export const CreateSchemaRequestSchema = v.object({
  Content: v.intersect([
    StringMin1Max100000Schema,
    v.pipe(v.any(), v.description('The source of the schema definition.')),
  ]),
  Description: v.optional(
    v.intersect([
      StringMin0Max256Schema,
      v.pipe(v.any(), v.description('A description of the schema.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagsSchema, v.pipe(v.any(), v.description('Tags associated with the schema.'))]),
  ),
  Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of schema.'))]),
})

export type CreateSchemaRequestSchema = v.InferOutput<typeof CreateSchemaRequestSchema>

export const DeleteDiscovererRequestSchema = v.partial(v.object({}))

export type DeleteDiscovererRequestSchema = v.InferOutput<typeof DeleteDiscovererRequestSchema>

export const DeleteRegistryRequestSchema = v.partial(v.object({}))

export type DeleteRegistryRequestSchema = v.InferOutput<typeof DeleteRegistryRequestSchema>

export const DeleteResourcePolicyRequestSchema = v.partial(v.object({}))

export type DeleteResourcePolicyRequestSchema = v.InferOutput<
  typeof DeleteResourcePolicyRequestSchema
>

export const DeleteSchemaRequestSchema = v.partial(v.object({}))

export type DeleteSchemaRequestSchema = v.InferOutput<typeof DeleteSchemaRequestSchema>

export const DeleteSchemaVersionRequestSchema = v.partial(v.object({}))

export type DeleteSchemaVersionRequestSchema = v.InferOutput<
  typeof DeleteSchemaVersionRequestSchema
>

export const DescribeCodeBindingRequestSchema = v.partial(v.object({}))

export type DescribeCodeBindingRequestSchema = v.InferOutput<
  typeof DescribeCodeBindingRequestSchema
>

export const DescribeDiscovererRequestSchema = v.partial(v.object({}))

export type DescribeDiscovererRequestSchema = v.InferOutput<typeof DescribeDiscovererRequestSchema>

export const DescribeRegistryRequestSchema = v.partial(v.object({}))

export type DescribeRegistryRequestSchema = v.InferOutput<typeof DescribeRegistryRequestSchema>

export const DescribeSchemaRequestSchema = v.partial(v.object({}))

export type DescribeSchemaRequestSchema = v.InferOutput<typeof DescribeSchemaRequestSchema>

export const ExportSchemaRequestSchema = v.partial(v.object({}))

export type ExportSchemaRequestSchema = v.InferOutput<typeof ExportSchemaRequestSchema>

export const GetCodeBindingSourceRequestSchema = v.partial(v.object({}))

export type GetCodeBindingSourceRequestSchema = v.InferOutput<
  typeof GetCodeBindingSourceRequestSchema
>

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = v.pipe(
  v.array(GetDiscoveredSchemaVersionItemInputSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ListOfGetDiscoveredSchemaVersionItemInputSchema = v.InferOutput<
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema
>

export const GetDiscoveredSchemaRequestSchema = v.object({
  Events: v.intersect([
    ListOfGetDiscoveredSchemaVersionItemInputSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
      ),
    ),
  ]),
  Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of event.'))]),
})

export type GetDiscoveredSchemaRequestSchema = v.InferOutput<
  typeof GetDiscoveredSchemaRequestSchema
>

export const GetResourcePolicyRequestSchema = v.partial(v.object({}))

export type GetResourcePolicyRequestSchema = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const ListDiscoverersRequestSchema = v.partial(v.object({}))

export type ListDiscoverersRequestSchema = v.InferOutput<typeof ListDiscoverersRequestSchema>

export const ListRegistriesRequestSchema = v.partial(v.object({}))

export type ListRegistriesRequestSchema = v.InferOutput<typeof ListRegistriesRequestSchema>

export const ListSchemaVersionsRequestSchema = v.partial(v.object({}))

export type ListSchemaVersionsRequestSchema = v.InferOutput<typeof ListSchemaVersionsRequestSchema>

export const ListSchemasRequestSchema = v.partial(v.object({}))

export type ListSchemasRequestSchema = v.InferOutput<typeof ListSchemasRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const PutCodeBindingRequestSchema = v.partial(v.object({}))

export type PutCodeBindingRequestSchema = v.InferOutput<typeof PutCodeBindingRequestSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.object({
    Policy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The resource-based policy.')),
    ]),
    RevisionId: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The revision ID of the policy.'))]),
    ),
  }),
  v.description('The name of the policy.'),
)

export type PutResourcePolicyRequestSchema = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const SearchSchemasRequestSchema = v.partial(v.object({}))

export type SearchSchemasRequestSchema = v.InferOutput<typeof SearchSchemasRequestSchema>

export const StartDiscovererRequestSchema = v.partial(v.object({}))

export type StartDiscovererRequestSchema = v.InferOutput<typeof StartDiscovererRequestSchema>

export const StopDiscovererRequestSchema = v.partial(v.object({}))

export type StopDiscovererRequestSchema = v.InferOutput<typeof StopDiscovererRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
  v.description(''),
)

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfStringSchema = v.InferOutput<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDiscovererRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringMin0Max256Schema,
      v.pipe(v.any(), v.description('The description of the discoverer to update.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Support discovery of schemas in events sent to the bus from another account. (default: true)',
        ),
      ),
    ]),
  }),
)

export type UpdateDiscovererRequestSchema = v.InferOutput<typeof UpdateDiscovererRequestSchema>

export const UpdateRegistryRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringMin0Max256Schema,
        v.pipe(v.any(), v.description('The description of the registry to update.')),
      ]),
    }),
  ),
  v.description('Updates the registry.'),
)

export type UpdateRegistryRequestSchema = v.InferOutput<typeof UpdateRegistryRequestSchema>

export const StringMin0Max36Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(36))

export type StringMin0Max36Schema = v.InferOutput<typeof StringMin0Max36Schema>

export const UpdateSchemaRequestSchema = v.partial(
  v.object({
    ClientTokenId: v.intersect([
      StringMin0Max36Schema,
      v.pipe(v.any(), v.description('The ID of the client token.')),
    ]),
    Content: v.intersect([
      StringMin1Max100000Schema,
      v.pipe(v.any(), v.description('The source of the schema definition.')),
    ]),
    Description: v.intersect([
      StringMin0Max256Schema,
      v.pipe(v.any(), v.description('The description of the schema.')),
    ]),
    Type: v.intersect([
      TypeSchema,
      v.pipe(v.any(), v.description('The schema type for the events schema.')),
    ]),
  }),
)

export type UpdateSchemaRequestSchema = v.InferOutput<typeof UpdateSchemaRequestSchema>
