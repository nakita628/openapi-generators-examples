import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ArnSchema = v.InferOutput<typeof ArnSchema>

export const UUIDSchema = v.pipe(
  v.string(),
  v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
)

export type UUIDSchema = v.InferOutput<typeof UUIDSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type NameSchema = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const NonBlankStringSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type NonBlankStringSchema = v.InferOutput<typeof NonBlankStringSchema>

export const SourceURISchema = v.pipe(
  v.string(),
  v.regex(
    /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type SourceURISchema = v.InferOutput<typeof SourceURISchema>

export const ObjectSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ObjectSchema = v.InferOutput<typeof ObjectSchema>

export const ScheduleConfigurationSchema = v.pipe(
  v.object({
    FirstExecutionFrom: v.optional(
      v.intersect([
        NonBlankStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
          ),
        ),
      ]),
    ),
    Object: v.optional(
      v.intersect([
        ObjectSchema,
        v.pipe(v.any(), v.description('The name of the object to pull from the data source.')),
      ]),
    ),
    ScheduleExpression: v.intersect([
      NonBlankStringSchema,
      v.pipe(v.any(), v.description('How often the data should be pulled from data source.')),
    ]),
  }),
  v.description('The name of the data and how often it should be pulled from the source.'),
)

export type ScheduleConfigurationSchema = v.InferOutput<typeof ScheduleConfigurationSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMapSchema = v.InferOutput<typeof TagMapSchema>

export const IdempotencyTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type IdempotencyTokenSchema = v.InferOutput<typeof IdempotencyTokenSchema>

export const NonBlankLongStringSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type NonBlankLongStringSchema = v.InferOutput<typeof NonBlankLongStringSchema>

export const FolderListSchema = v.pipe(
  v.array(NonBlankLongStringSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type FolderListSchema = v.InferOutput<typeof FolderListSchema>

export const FieldsSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type FieldsSchema = v.InferOutput<typeof FieldsSchema>

export const FieldsListSchema = v.pipe(v.array(FieldsSchema), v.minLength(1), v.maxLength(2048))

export type FieldsListSchema = v.InferOutput<typeof FieldsListSchema>

export const FieldsMapSchema = v.record(v.string(), FieldsListSchema)

export type FieldsMapSchema = v.InferOutput<typeof FieldsMapSchema>

export const FileConfigurationSchema = v.pipe(
  v.object({
    Folders: v.intersect([
      FolderListSchema,
      v.pipe(
        v.any(),
        v.description('Identifiers for the source folders to pull all files from recursively.'),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        FieldsMapSchema,
        v.pipe(
          v.any(),
          v.description('Restrictions for what files should be pulled from the source.'),
        ),
      ]),
    ),
  }),
  v.description('The configuration for what files should be pulled from the source.'),
)

export type FileConfigurationSchema = v.InferOutput<typeof FileConfigurationSchema>

export const ObjectConfigurationSchema = v.pipe(
  v.record(v.string(), FieldsMapSchema),
  v.description('The configuration for what data should be pulled from the source.'),
)

export type ObjectConfigurationSchema = v.InferOutput<typeof ObjectConfigurationSchema>

export const CreateDataIntegrationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The Amazon Resource Name (ARN)'))]),
    Id: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('A unique identifier.'))]),
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the DataIntegration.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the DataIntegration.')),
    ]),
    KmsKey: v.intersect([
      NonBlankStringSchema,
      v.pipe(v.any(), v.description('The KMS key for the DataIntegration.')),
    ]),
    SourceURI: v.intersect([
      SourceURISchema,
      v.pipe(v.any(), v.description('The URI of the data source.')),
    ]),
    ScheduleConfiguration: v.intersect([
      ScheduleConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The name of the data and how often it should be pulled from the source.'),
      ),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
    ClientToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
    FileConfiguration: v.intersect([
      FileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what files should be pulled from the source.'),
      ),
    ]),
    ObjectConfiguration: v.intersect([
      ObjectConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what data should be pulled from the source.'),
      ),
    ]),
  }),
)

export type CreateDataIntegrationResponseSchema = v.InferOutput<
  typeof CreateDataIntegrationResponseSchema
>

export const InternalServiceErrorSchema = v.any()

export type InternalServiceErrorSchema = v.InferOutput<typeof InternalServiceErrorSchema>

export const ResourceQuotaExceededExceptionSchema = v.any()

export type ResourceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ResourceQuotaExceededExceptionSchema
>

export const DuplicateResourceExceptionSchema = v.any()

export type DuplicateResourceExceptionSchema = v.InferOutput<
  typeof DuplicateResourceExceptionSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const CreateEventIntegrationResponseSchema = v.partial(
  v.object({
    EventIntegrationArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the event integration. ')),
    ]),
  }),
)

export type CreateEventIntegrationResponseSchema = v.InferOutput<
  typeof CreateEventIntegrationResponseSchema
>

export const SourceSchema = v.pipe(
  v.string(),
  v.regex(/^aws\.partner\/.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SourceSchema = v.InferOutput<typeof SourceSchema>

export const DeleteDataIntegrationResponseSchema = v.partial(v.object({}))

export type DeleteDataIntegrationResponseSchema = v.InferOutput<
  typeof DeleteDataIntegrationResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeleteEventIntegrationResponseSchema = v.partial(v.object({}))

export type DeleteEventIntegrationResponseSchema = v.InferOutput<
  typeof DeleteEventIntegrationResponseSchema
>

export const GetDataIntegrationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DataIntegration.')),
    ]),
    Id: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('A unique identifier.'))]),
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the DataIntegration.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The KMS key for the DataIntegration.')),
    ]),
    KmsKey: v.intersect([
      NonBlankStringSchema,
      v.pipe(v.any(), v.description('The KMS key for the DataIntegration.')),
    ]),
    SourceURI: v.intersect([
      SourceURISchema,
      v.pipe(v.any(), v.description('The URI of the data source.')),
    ]),
    ScheduleConfiguration: v.intersect([
      ScheduleConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The name of the data and how often it should be pulled from the source.'),
      ),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
    FileConfiguration: v.intersect([
      FileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what files should be pulled from the source.'),
      ),
    ]),
    ObjectConfiguration: v.intersect([
      ObjectConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what data should be pulled from the source.'),
      ),
    ]),
  }),
)

export type GetDataIntegrationResponseSchema = v.InferOutput<
  typeof GetDataIntegrationResponseSchema
>

export const EventBridgeBusSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type EventBridgeBusSchema = v.InferOutput<typeof EventBridgeBusSchema>

export const EventFilterSchema = v.pipe(
  v.object({
    Source: v.intersect([
      SourceSchema,
      v.pipe(v.any(), v.description('The source of the events.')),
    ]),
  }),
  v.description('The event filter.'),
)

export type EventFilterSchema = v.InferOutput<typeof EventFilterSchema>

export const GetEventIntegrationResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the event integration. ')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the event integration.')),
    ]),
    EventIntegrationArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the event integration.')),
    ]),
    EventBridgeBus: v.intersect([
      EventBridgeBusSchema,
      v.pipe(v.any(), v.description('The EventBridge bus.')),
    ]),
    EventFilter: v.intersect([
      EventFilterSchema,
      v.pipe(v.any(), v.description('The event filter.')),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
  }),
)

export type GetEventIntegrationResponseSchema = v.InferOutput<
  typeof GetEventIntegrationResponseSchema
>

export const ClientIdSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ClientIdSchema = v.InferOutput<typeof ClientIdSchema>

export const DataIntegrationAssociationSummarySchema = v.pipe(
  v.partial(
    v.object({
      DataIntegrationAssociationArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the DataIntegration association.'),
        ),
      ]),
      DataIntegrationArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the DataIntegration.')),
      ]),
      ClientId: v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the client that is associated with the DataIntegration association.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about the DataIntegration association.'),
)

export type DataIntegrationAssociationSummarySchema = v.InferOutput<
  typeof DataIntegrationAssociationSummarySchema
>

export const DataIntegrationAssociationsListSchema = v.pipe(
  v.array(DataIntegrationAssociationSummarySchema),
  v.minLength(1),
  v.maxLength(50),
)

export type DataIntegrationAssociationsListSchema = v.InferOutput<
  typeof DataIntegrationAssociationsListSchema
>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ListDataIntegrationAssociationsResponseSchema = v.partial(
  v.object({
    DataIntegrationAssociations: v.intersect([
      DataIntegrationAssociationsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) and unique ID of the DataIntegration association.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListDataIntegrationAssociationsResponseSchema = v.InferOutput<
  typeof ListDataIntegrationAssociationsResponseSchema
>

export const DataIntegrationSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the DataIntegration.')),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the DataIntegration.')),
      ]),
      SourceURI: v.intersect([
        SourceURISchema,
        v.pipe(v.any(), v.description('The URI of the data source.')),
      ]),
    }),
  ),
  v.description('Summary information about the DataIntegration.'),
)

export type DataIntegrationSummarySchema = v.InferOutput<typeof DataIntegrationSummarySchema>

export const DataIntegrationsListSchema = v.pipe(
  v.array(DataIntegrationSummarySchema),
  v.minLength(1),
  v.maxLength(50),
)

export type DataIntegrationsListSchema = v.InferOutput<typeof DataIntegrationsListSchema>

export const ListDataIntegrationsResponseSchema = v.partial(
  v.object({
    DataIntegrations: v.intersect([
      DataIntegrationsListSchema,
      v.pipe(v.any(), v.description('The DataIntegrations associated with this account.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListDataIntegrationsResponseSchema = v.InferOutput<
  typeof ListDataIntegrationsResponseSchema
>

export const EventBridgeRuleNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type EventBridgeRuleNameSchema = v.InferOutput<typeof EventBridgeRuleNameSchema>

export const ClientAssociationMetadataSchema = v.record(v.string(), NonBlankStringSchema)

export type ClientAssociationMetadataSchema = v.InferOutput<typeof ClientAssociationMetadataSchema>

export const EventIntegrationAssociationSchema = v.pipe(
  v.partial(
    v.object({
      EventIntegrationAssociationArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the event integration association.'),
        ),
      ]),
      EventIntegrationAssociationId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The identifier for the event integration association.')),
      ]),
      EventIntegrationName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the event integration.')),
      ]),
      ClientId: v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the client that is associated with the event integration.',
          ),
        ),
      ]),
      EventBridgeRuleName: v.intersect([
        EventBridgeRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the EventBridge rule.')),
      ]),
      ClientAssociationMetadata: v.intersect([
        ClientAssociationMetadataSchema,
        v.pipe(v.any(), v.description('The metadata associated with the client.')),
      ]),
    }),
  ),
  v.description('The event integration association.'),
)

export type EventIntegrationAssociationSchema = v.InferOutput<
  typeof EventIntegrationAssociationSchema
>

export const EventIntegrationAssociationsListSchema = v.pipe(
  v.array(EventIntegrationAssociationSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type EventIntegrationAssociationsListSchema = v.InferOutput<
  typeof EventIntegrationAssociationsListSchema
>

export const ListEventIntegrationAssociationsResponseSchema = v.partial(
  v.object({
    EventIntegrationAssociations: v.intersect([
      EventIntegrationAssociationsListSchema,
      v.pipe(v.any(), v.description('The event integration associations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventIntegrationAssociationsResponseSchema = v.InferOutput<
  typeof ListEventIntegrationAssociationsResponseSchema
>

export const EventIntegrationSchema = v.pipe(
  v.partial(
    v.object({
      EventIntegrationArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the event integration.')),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the event integration.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The event integration description.')),
      ]),
      EventFilter: v.intersect([
        EventFilterSchema,
        v.pipe(v.any(), v.description('The event integration filter.')),
      ]),
      EventBridgeBus: v.intersect([
        EventBridgeBusSchema,
        v.pipe(v.any(), v.description('The Amazon EventBridge bus for the event integration.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The event integration.'),
)

export type EventIntegrationSchema = v.InferOutput<typeof EventIntegrationSchema>

export const EventIntegrationsListSchema = v.pipe(
  v.array(EventIntegrationSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type EventIntegrationsListSchema = v.InferOutput<typeof EventIntegrationsListSchema>

export const ListEventIntegrationsResponseSchema = v.partial(
  v.object({
    EventIntegrations: v.intersect([
      EventIntegrationsListSchema,
      v.pipe(v.any(), v.description('The event integrations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventIntegrationsResponseSchema = v.InferOutput<
  typeof ListEventIntegrationsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Information about the tags.')),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const UpdateDataIntegrationResponseSchema = v.partial(v.object({}))

export type UpdateDataIntegrationResponseSchema = v.InferOutput<
  typeof UpdateDataIntegrationResponseSchema
>

export const UpdateEventIntegrationResponseSchema = v.partial(v.object({}))

export type UpdateEventIntegrationResponseSchema = v.InferOutput<
  typeof UpdateEventIntegrationResponseSchema
>

export const CreateDataIntegrationRequestSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the DataIntegration.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the DataIntegration.')),
    ]),
  ),
  KmsKey: v.intersect([
    NonBlankStringSchema,
    v.pipe(v.any(), v.description('The KMS key for the DataIntegration.')),
  ]),
  SourceURI: v.intersect([
    SourceURISchema,
    v.pipe(v.any(), v.description('The URI of the data source.')),
  ]),
  ScheduleConfig: v.intersect([
    ScheduleConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('The name of the data and how often it should be pulled from the source.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
  ),
  FileConfiguration: v.optional(
    v.intersect([
      FileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what files should be pulled from the source.'),
      ),
    ]),
  ),
  ObjectConfiguration: v.optional(
    v.intersect([
      ObjectConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what data should be pulled from the source.'),
      ),
    ]),
  ),
})

export type CreateDataIntegrationRequestSchema = v.InferOutput<
  typeof CreateDataIntegrationRequestSchema
>

export const CreateEventIntegrationRequestSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the event integration.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the event integration.')),
    ]),
  ),
  EventFilter: v.intersect([
    EventFilterSchema,
    v.pipe(v.any(), v.description('The event filter.')),
  ]),
  EventBridgeBus: v.intersect([
    EventBridgeBusSchema,
    v.pipe(v.any(), v.description('The EventBridge bus.')),
  ]),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
  ),
})

export type CreateEventIntegrationRequestSchema = v.InferOutput<
  typeof CreateEventIntegrationRequestSchema
>

export const IdentifierSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type IdentifierSchema = v.InferOutput<typeof IdentifierSchema>

export const DeleteDataIntegrationRequestSchema = v.partial(v.object({}))

export type DeleteDataIntegrationRequestSchema = v.InferOutput<
  typeof DeleteDataIntegrationRequestSchema
>

export const DeleteEventIntegrationRequestSchema = v.partial(v.object({}))

export type DeleteEventIntegrationRequestSchema = v.InferOutput<
  typeof DeleteEventIntegrationRequestSchema
>

export const GetDataIntegrationRequestSchema = v.partial(v.object({}))

export type GetDataIntegrationRequestSchema = v.InferOutput<typeof GetDataIntegrationRequestSchema>

export const GetEventIntegrationRequestSchema = v.partial(v.object({}))

export type GetEventIntegrationRequestSchema = v.InferOutput<
  typeof GetEventIntegrationRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListDataIntegrationAssociationsRequestSchema = v.partial(v.object({}))

export type ListDataIntegrationAssociationsRequestSchema = v.InferOutput<
  typeof ListDataIntegrationAssociationsRequestSchema
>

export const ListDataIntegrationsRequestSchema = v.partial(v.object({}))

export type ListDataIntegrationsRequestSchema = v.InferOutput<
  typeof ListDataIntegrationsRequestSchema
>

export const ListEventIntegrationAssociationsRequestSchema = v.partial(v.object({}))

export type ListEventIntegrationAssociationsRequestSchema = v.InferOutput<
  typeof ListEventIntegrationAssociationsRequestSchema
>

export const ListEventIntegrationsRequestSchema = v.partial(v.object({}))

export type ListEventIntegrationsRequestSchema = v.InferOutput<
  typeof ListEventIntegrationsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    ),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDataIntegrationRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the DataIntegration.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the DataIntegration.')),
    ]),
  }),
)

export type UpdateDataIntegrationRequestSchema = v.InferOutput<
  typeof UpdateDataIntegrationRequestSchema
>

export const UpdateEventIntegrationRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the event inegration.')),
    ]),
  }),
)

export type UpdateEventIntegrationRequestSchema = v.InferOutput<
  typeof UpdateEventIntegrationRequestSchema
>
