import { type } from 'arktype'

export const ArnSchema = type('string')
  .and(
    /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ArnSchema = typeof ArnSchema.infer

export const UUIDSchema = type('string').and(
  /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
)

export type UUIDSchema = typeof UUIDSchema.infer

export const NameSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type NameSchema = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type DescriptionSchema = typeof DescriptionSchema.infer

export const NonBlankStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type NonBlankStringSchema = typeof NonBlankStringSchema.infer

export const SourceURISchema = type('string')
  .and(
    /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SourceURISchema = typeof SourceURISchema.infer

export const ObjectSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ObjectSchema = typeof ObjectSchema.infer

export const ScheduleConfigurationSchema = type({
  'FirstExecutionFrom?': type(NonBlankStringSchema).and(
    type('unknown').describe(
      'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
    ),
  ),
  'Object?': type(ObjectSchema).and(
    type('unknown').describe('The name of the object to pull from the data source.'),
  ),
  ScheduleExpression: type(NonBlankStringSchema).and(
    type('unknown').describe('How often the data should be pulled from data source.'),
  ),
}).describe('The name of the data and how often it should be pulled from the source.')

export type ScheduleConfigurationSchema = typeof ScheduleConfigurationSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValueSchema = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IdempotencyTokenSchema = typeof IdempotencyTokenSchema.infer

export const NonBlankLongStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type NonBlankLongStringSchema = typeof NonBlankLongStringSchema.infer

export const FolderListSchema = type(type(NonBlankLongStringSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type FolderListSchema = typeof FolderListSchema.infer

export const FieldsSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FieldsSchema = typeof FieldsSchema.infer

export const FieldsListSchema = type(type(FieldsSchema).array()).and(type('1 <= unknown[] <= 2048'))

export type FieldsListSchema = typeof FieldsListSchema.infer

export const FieldsMapSchema = type({ '[string]': FieldsListSchema })

export type FieldsMapSchema = typeof FieldsMapSchema.infer

export const FileConfigurationSchema = type({
  Folders: type(FolderListSchema).and(
    type('unknown').describe(
      'Identifiers for the source folders to pull all files from recursively.',
    ),
  ),
  'Filters?': type(FieldsMapSchema).and(
    type('unknown').describe('Restrictions for what files should be pulled from the source.'),
  ),
}).describe('The configuration for what files should be pulled from the source.')

export type FileConfigurationSchema = typeof FileConfigurationSchema.infer

export const ObjectConfigurationSchema = type({ '[string]': FieldsMapSchema }).describe(
  'The configuration for what data should be pulled from the source.',
)

export type ObjectConfigurationSchema = typeof ObjectConfigurationSchema.infer

export const CreateDataIntegrationResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The Amazon Resource Name (ARN)')),
  'Id?': type(UUIDSchema).and(type('unknown').describe('A unique identifier.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the DataIntegration.'),
  ),
  'KmsKey?': type(NonBlankStringSchema).and(
    type('unknown').describe('The KMS key for the DataIntegration.'),
  ),
  'SourceURI?': type(SourceURISchema).and(type('unknown').describe('The URI of the data source.')),
  'ScheduleConfiguration?': type(ScheduleConfigurationSchema).and(
    type('unknown').describe(
      'The name of the data and how often it should be pulled from the source.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'FileConfiguration?': type(FileConfigurationSchema).and(
    type('unknown').describe('The configuration for what files should be pulled from the source.'),
  ),
  'ObjectConfiguration?': type(ObjectConfigurationSchema).and(
    type('unknown').describe('The configuration for what data should be pulled from the source.'),
  ),
})

export type CreateDataIntegrationResponseSchema = typeof CreateDataIntegrationResponseSchema.infer

export const InternalServiceErrorSchema = type('unknown')

export type InternalServiceErrorSchema = typeof InternalServiceErrorSchema.infer

export const ResourceQuotaExceededExceptionSchema = type('unknown')

export type ResourceQuotaExceededExceptionSchema = typeof ResourceQuotaExceededExceptionSchema.infer

export const DuplicateResourceExceptionSchema = type('unknown')

export type DuplicateResourceExceptionSchema = typeof DuplicateResourceExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestExceptionSchema = typeof InvalidRequestExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const CreateEventIntegrationResponseSchema = type({
  'EventIntegrationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event integration. '),
  ),
})

export type CreateEventIntegrationResponseSchema = typeof CreateEventIntegrationResponseSchema.infer

export const SourceSchema = type('string')
  .and(/^aws\.partner\/.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SourceSchema = typeof SourceSchema.infer

export const DeleteDataIntegrationResponseSchema = type({})

export type DeleteDataIntegrationResponseSchema = typeof DeleteDataIntegrationResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const DeleteEventIntegrationResponseSchema = type({})

export type DeleteEventIntegrationResponseSchema = typeof DeleteEventIntegrationResponseSchema.infer

export const GetDataIntegrationResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DataIntegration.'),
  ),
  'Id?': type(UUIDSchema).and(type('unknown').describe('A unique identifier.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The KMS key for the DataIntegration.'),
  ),
  'KmsKey?': type(NonBlankStringSchema).and(
    type('unknown').describe('The KMS key for the DataIntegration.'),
  ),
  'SourceURI?': type(SourceURISchema).and(type('unknown').describe('The URI of the data source.')),
  'ScheduleConfiguration?': type(ScheduleConfigurationSchema).and(
    type('unknown').describe(
      'The name of the data and how often it should be pulled from the source.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'FileConfiguration?': type(FileConfigurationSchema).and(
    type('unknown').describe('The configuration for what files should be pulled from the source.'),
  ),
  'ObjectConfiguration?': type(ObjectConfigurationSchema).and(
    type('unknown').describe('The configuration for what data should be pulled from the source.'),
  ),
})

export type GetDataIntegrationResponseSchema = typeof GetDataIntegrationResponseSchema.infer

export const EventBridgeBusSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EventBridgeBusSchema = typeof EventBridgeBusSchema.infer

export const EventFilterSchema = type({
  Source: type(SourceSchema).and(type('unknown').describe('The source of the events.')),
}).describe('The event filter.')

export type EventFilterSchema = typeof EventFilterSchema.infer

export const GetEventIntegrationResponseSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the event integration. ')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the event integration.'),
  ),
  'EventIntegrationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the event integration.'),
  ),
  'EventBridgeBus?': type(EventBridgeBusSchema).and(
    type('unknown').describe('The EventBridge bus.'),
  ),
  'EventFilter?': type(EventFilterSchema).and(type('unknown').describe('The event filter.')),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type GetEventIntegrationResponseSchema = typeof GetEventIntegrationResponseSchema.infer

export const ClientIdSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ClientIdSchema = typeof ClientIdSchema.infer

export const DataIntegrationAssociationSummarySchema = type({
  'DataIntegrationAssociationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the DataIntegration association.'),
  ),
  'DataIntegrationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the DataIntegration.'),
  ),
  'ClientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      'The identifier for the client that is associated with the DataIntegration association.',
    ),
  ),
}).describe('Summary information about the DataIntegration association.')

export type DataIntegrationAssociationSummarySchema =
  typeof DataIntegrationAssociationSummarySchema.infer

export const DataIntegrationAssociationsListSchema = type(
  type(DataIntegrationAssociationSummarySchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type DataIntegrationAssociationsListSchema =
  typeof DataIntegrationAssociationsListSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

export const ListDataIntegrationAssociationsResponseSchema = type({
  'DataIntegrationAssociations?': type(DataIntegrationAssociationsListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) and unique ID of the DataIntegration association.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListDataIntegrationAssociationsResponseSchema =
  typeof ListDataIntegrationAssociationsResponseSchema.infer

export const DataIntegrationSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the DataIntegration.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'SourceURI?': type(SourceURISchema).and(type('unknown').describe('The URI of the data source.')),
}).describe('Summary information about the DataIntegration.')

export type DataIntegrationSummarySchema = typeof DataIntegrationSummarySchema.infer

export const DataIntegrationsListSchema = type(type(DataIntegrationSummarySchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type DataIntegrationsListSchema = typeof DataIntegrationsListSchema.infer

export const ListDataIntegrationsResponseSchema = type({
  'DataIntegrations?': type(DataIntegrationsListSchema).and(
    type('unknown').describe('The DataIntegrations associated with this account.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListDataIntegrationsResponseSchema = typeof ListDataIntegrationsResponseSchema.infer

export const EventBridgeRuleNameSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type EventBridgeRuleNameSchema = typeof EventBridgeRuleNameSchema.infer

export const ClientAssociationMetadataSchema = type({ '[string]': NonBlankStringSchema })

export type ClientAssociationMetadataSchema = typeof ClientAssociationMetadataSchema.infer

export const EventIntegrationAssociationSchema = type({
  'EventIntegrationAssociationArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the event integration association.',
    ),
  ),
  'EventIntegrationAssociationId?': type(UUIDSchema).and(
    type('unknown').describe('The identifier for the event integration association.'),
  ),
  'EventIntegrationName?': type(NameSchema).and(
    type('unknown').describe('The name of the event integration.'),
  ),
  'ClientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      'The identifier for the client that is associated with the event integration.',
    ),
  ),
  'EventBridgeRuleName?': type(EventBridgeRuleNameSchema).and(
    type('unknown').describe('The name of the EventBridge rule.'),
  ),
  'ClientAssociationMetadata?': type(ClientAssociationMetadataSchema).and(
    type('unknown').describe('The metadata associated with the client.'),
  ),
}).describe('The event integration association.')

export type EventIntegrationAssociationSchema = typeof EventIntegrationAssociationSchema.infer

export const EventIntegrationAssociationsListSchema = type(
  type(EventIntegrationAssociationSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type EventIntegrationAssociationsListSchema =
  typeof EventIntegrationAssociationsListSchema.infer

export const ListEventIntegrationAssociationsResponseSchema = type({
  'EventIntegrationAssociations?': type(EventIntegrationAssociationsListSchema).and(
    type('unknown').describe('The event integration associations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListEventIntegrationAssociationsResponseSchema =
  typeof ListEventIntegrationAssociationsResponseSchema.infer

export const EventIntegrationSchema = type({
  'EventIntegrationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event integration.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the event integration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The event integration description.'),
  ),
  'EventFilter?': type(EventFilterSchema).and(
    type('unknown').describe('The event integration filter.'),
  ),
  'EventBridgeBus?': type(EventBridgeBusSchema).and(
    type('unknown').describe('The Amazon EventBridge bus for the event integration.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('The event integration.')

export type EventIntegrationSchema = typeof EventIntegrationSchema.infer

export const EventIntegrationsListSchema = type(type(EventIntegrationSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type EventIntegrationsListSchema = typeof EventIntegrationsListSchema.infer

export const ListEventIntegrationsResponseSchema = type({
  'EventIntegrations?': type(EventIntegrationsListSchema).and(
    type('unknown').describe('The event integrations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListEventIntegrationsResponseSchema = typeof ListEventIntegrationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('Information about the tags.')),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const UpdateDataIntegrationResponseSchema = type({})

export type UpdateDataIntegrationResponseSchema = typeof UpdateDataIntegrationResponseSchema.infer

export const UpdateEventIntegrationResponseSchema = type({})

export type UpdateEventIntegrationResponseSchema = typeof UpdateEventIntegrationResponseSchema.infer

export const CreateDataIntegrationRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the DataIntegration.'),
  ),
  KmsKey: type(NonBlankStringSchema).and(
    type('unknown').describe('The KMS key for the DataIntegration.'),
  ),
  SourceURI: type(SourceURISchema).and(type('unknown').describe('The URI of the data source.')),
  ScheduleConfig: type(ScheduleConfigurationSchema).and(
    type('unknown').describe(
      'The name of the data and how often it should be pulled from the source.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'FileConfiguration?': type(FileConfigurationSchema).and(
    type('unknown').describe('The configuration for what files should be pulled from the source.'),
  ),
  'ObjectConfiguration?': type(ObjectConfigurationSchema).and(
    type('unknown').describe('The configuration for what data should be pulled from the source.'),
  ),
})

export type CreateDataIntegrationRequestSchema = typeof CreateDataIntegrationRequestSchema.infer

export const CreateEventIntegrationRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the event integration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the event integration.'),
  ),
  EventFilter: type(EventFilterSchema).and(type('unknown').describe('The event filter.')),
  EventBridgeBus: type(EventBridgeBusSchema).and(type('unknown').describe('The EventBridge bus.')),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateEventIntegrationRequestSchema = typeof CreateEventIntegrationRequestSchema.infer

export const IdentifierSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type IdentifierSchema = typeof IdentifierSchema.infer

export const DeleteDataIntegrationRequestSchema = type({})

export type DeleteDataIntegrationRequestSchema = typeof DeleteDataIntegrationRequestSchema.infer

export const DeleteEventIntegrationRequestSchema = type({})

export type DeleteEventIntegrationRequestSchema = typeof DeleteEventIntegrationRequestSchema.infer

export const GetDataIntegrationRequestSchema = type({})

export type GetDataIntegrationRequestSchema = typeof GetDataIntegrationRequestSchema.infer

export const GetEventIntegrationRequestSchema = type({})

export type GetEventIntegrationRequestSchema = typeof GetEventIntegrationRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListDataIntegrationAssociationsRequestSchema = type({})

export type ListDataIntegrationAssociationsRequestSchema =
  typeof ListDataIntegrationAssociationsRequestSchema.infer

export const ListDataIntegrationsRequestSchema = type({})

export type ListDataIntegrationsRequestSchema = typeof ListDataIntegrationsRequestSchema.infer

export const ListEventIntegrationAssociationsRequestSchema = type({})

export type ListEventIntegrationAssociationsRequestSchema =
  typeof ListEventIntegrationAssociationsRequestSchema.infer

export const ListEventIntegrationsRequestSchema = type({})

export type ListEventIntegrationsRequestSchema = typeof ListEventIntegrationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateDataIntegrationRequestSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the DataIntegration.'),
  ),
})

export type UpdateDataIntegrationRequestSchema = typeof UpdateDataIntegrationRequestSchema.infer

export const UpdateEventIntegrationRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the event inegration.'),
  ),
})

export type UpdateEventIntegrationRequestSchema = typeof UpdateEventIntegrationRequestSchema.infer
