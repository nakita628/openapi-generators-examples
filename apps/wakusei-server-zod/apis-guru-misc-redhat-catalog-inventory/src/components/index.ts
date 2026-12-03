import * as z from 'zod'

export const AppliedInventoriesParametersServicePlanSchema = z.strictObject({
  service_parameters: z
    .object({})
    .meta({
      description:
        'The provider specific parameters needed to compute list of used service inventories',
    })
    .exactOptional(),
})

export type AppliedInventoriesParametersServicePlanSchema = z.infer<
  typeof AppliedInventoriesParametersServicePlanSchema
>

export const UUIDSchema = z.uuid().meta({ description: 'UUID of task', readOnly: true })

export type UUIDSchema = z.infer<typeof UUIDSchema>

export const IDSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ description: 'ID of the resource', readOnly: true })

export type IDSchema = z.infer<typeof IDSchema>

export const TaskSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  child_task_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).exactOptional(),
  controller_message_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: UUIDSchema.exactOptional(),
  input: z
    .object({})
    .meta({ examples: ['Task payload input content'], readOnly: true })
    .exactOptional(),
  message: z
    .string()
    .meta({ examples: ['received message starting inventory collection'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Order Service Plan'] })
    .exactOptional(),
  output: z
    .object({})
    .meta({ examples: ['Result of Task Execution'] })
    .exactOptional(),
  owner: z
    .string()
    .meta({ examples: ['jdoe'], readOnly: true })
    .exactOptional(),
  source_id: IDSchema.exactOptional(),
  state: z
    .enum(['pending', 'queued', 'running', 'timedout', 'completed'])
    .meta({ examples: ['running'] })
    .exactOptional(),
  status: z
    .enum(['ok', 'warn', 'unchanged', 'error'])
    .meta({ examples: ['error'] })
    .exactOptional(),
  target_source_ref: z.string().exactOptional(),
  target_type: z.string().exactOptional(),
  type: z
    .string()
    .meta({ examples: ['CloudConnectorTask'] })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type TaskSchema = z.infer<typeof TaskSchema>

export const CheckAvailabilityTaskSchema = TaskSchema

export type CheckAvailabilityTaskSchema = z.infer<typeof CheckAvailabilityTaskSchema>

export const CollectionLinksSchema = z.object({
  first: z.string().exactOptional(),
  last: z.string().exactOptional(),
  next: z.string().exactOptional(),
  prev: z.string().exactOptional(),
})

export type CollectionLinksSchema = z.infer<typeof CollectionLinksSchema>

export const CollectionMetadataSchema = z.object({
  count: z.int().exactOptional(),
  limit: z.int().exactOptional(),
  offset: z.int().exactOptional(),
})

export type CollectionMetadataSchema = z.infer<typeof CollectionMetadataSchema>

export const ErrorNotFoundSchema = z.object({
  errors: z
    .array(
      z.object({
        detail: z
          .string()
          .meta({ examples: ['Record not found'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['404'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type ErrorNotFoundSchema = z.infer<typeof ErrorNotFoundSchema>

export const FullRefreshPersisterTaskSchema = TaskSchema

export type FullRefreshPersisterTaskSchema = z.infer<typeof FullRefreshPersisterTaskSchema>

export const FullRefreshUploadTaskSchema = TaskSchema

export type FullRefreshUploadTaskSchema = z.infer<typeof FullRefreshUploadTaskSchema>

export const GraphQLRequestSchema = z.object({
  operationName: z
    .string()
    .default('')
    .meta({
      description:
        'If the Query contains several named operations, the operationName controls which one should be executed',
    })
    .exactOptional(),
  query: z.string().default('{}').meta({ description: 'The GraphQL query' }),
  variables: z
    .object({})
    .nullable()
    .meta({ description: 'Optional Query variables' })
    .exactOptional(),
})

export type GraphQLRequestSchema = z.infer<typeof GraphQLRequestSchema>

export const GraphQLResponseSchema = z.object({
  data: z.object({}).meta({ description: 'Results from the GraphQL query' }).exactOptional(),
  errors: z
    .array(z.object({}))
    .meta({ description: 'Errors resulting from the GraphQL query' })
    .exactOptional(),
})

export type GraphQLResponseSchema = z.infer<typeof GraphQLResponseSchema>

export const IncrementalRefreshUploadTaskSchema = TaskSchema

export type IncrementalRefreshUploadTaskSchema = z.infer<typeof IncrementalRefreshUploadTaskSchema>

export const LaunchJobTaskSchema = TaskSchema

export type LaunchJobTaskSchema = z.infer<typeof LaunchJobTaskSchema>

export const OrderParametersServiceOfferingSchema = z.strictObject({
  provider_control_parameters: z
    .object({})
    .meta({
      description:
        'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
    })
    .exactOptional(),
  service_parameters: z
    .object({})
    .meta({ description: 'JSON object with provisioning parameters' })
    .exactOptional(),
  service_plan_id: IDSchema.exactOptional(),
})

export type OrderParametersServiceOfferingSchema = z.infer<
  typeof OrderParametersServiceOfferingSchema
>

export const OrderParametersServicePlanSchema = z.strictObject({
  provider_control_parameters: z
    .object({})
    .meta({
      description:
        'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
    })
    .exactOptional(),
  service_parameters: z
    .object({})
    .meta({ description: 'JSON object with provisioning parameters' })
    .exactOptional(),
})

export type OrderParametersServicePlanSchema = z.infer<typeof OrderParametersServicePlanSchema>

export const ServiceCredentialSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  service_credential_type_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().meta({ readOnly: true }).exactOptional(),
  source_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  type_name: z.string().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceCredentialSchema = z.infer<typeof ServiceCredentialSchema>

export const ServiceCredentialTypeSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  kind: z.string().meta({ readOnly: true }).exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  namespace: z.string().meta({ readOnly: true }).exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceCredentialTypeSchema = z.infer<typeof ServiceCredentialTypeSchema>

export const ServiceCredentialTypesCollectionSchema = z.object({
  data: z.array(ServiceCredentialTypeSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServiceCredentialTypesCollectionSchema = z.infer<
  typeof ServiceCredentialTypesCollectionSchema
>

export const ServiceCredentialsCollectionSchema = z.object({
  data: z.array(ServiceCredentialSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServiceCredentialsCollectionSchema = z.infer<typeof ServiceCredentialsCollectionSchema>

export const ServiceInstanceSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  external_url: z.string().meta({ readOnly: true }).exactOptional(),
  extra: z
    .object({})
    .meta({ description: 'Extra information about this object in JSON format', readOnly: true })
    .exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample ServiceInstance'], readOnly: true })
    .exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  root_service_instance_id: IDSchema.exactOptional(),
  service_inventory_id: IDSchema.exactOptional(),
  service_offering_id: IDSchema.exactOptional(),
  service_plan_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.uuid().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceInstanceSchema = z.infer<typeof ServiceInstanceSchema>

export const ServiceInstanceNodeSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  extra: z.object({}).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  root_service_instance_id: IDSchema.exactOptional(),
  service_instance_id: IDSchema.exactOptional(),
  service_inventory_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().exactOptional(),
  source_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceInstanceNodeSchema = z.infer<typeof ServiceInstanceNodeSchema>

export const ServiceInstanceNodesCollectionSchema = z.object({
  data: z.array(ServiceInstanceNodeSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServiceInstanceNodesCollectionSchema = z.infer<
  typeof ServiceInstanceNodesCollectionSchema
>

export const ServiceInstancesCollectionSchema = z.object({
  data: z.array(ServiceInstanceSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServiceInstancesCollectionSchema = z.infer<typeof ServiceInstancesCollectionSchema>

export const ServiceInventorySchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
  extra: z.object({}).meta({ readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().meta({ readOnly: true }).exactOptional(),
  source_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceInventorySchema = z.infer<typeof ServiceInventorySchema>

export const ServiceInventoriesCollectionSchema = z.object({
  data: z.array(ServiceInventorySchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServiceInventoriesCollectionSchema = z.infer<typeof ServiceInventoriesCollectionSchema>

export const ServiceOfferingSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z
    .string()
    .meta({ examples: ['This is a short description'], readOnly: true })
    .exactOptional(),
  display_name: z
    .string()
    .meta({ examples: ['MariaDB (Ephemeral)'], readOnly: true })
    .exactOptional(),
  distributor: z
    .string()
    .meta({ examples: ['Red Hat, Inc.'], readOnly: true })
    .exactOptional(),
  documentation_url: z
    .string()
    .meta({
      examples: [
        'https://github.com/sclorg/mariadb-container/blob/master/10.2/root/usr/share/container-scripts/mysql/README.md',
      ],
      readOnly: true,
    })
    .exactOptional(),
  extra: z
    .object({})
    .meta({ description: 'Extra information about this object in JSON format', readOnly: true })
    .exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  long_description: z
    .string()
    .meta({
      examples: ['This template provides a standalone MariaDB server with a database created...'],
      readOnly: true,
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample Service Offering'], readOnly: true })
    .exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  service_inventory_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z
    .string()
    .meta({
      description: 'The native reference used by the Source to refer to this object',
      examples: ['object-12345_67890'],
      readOnly: true,
    })
    .exactOptional(),
  support_url: z
    .string()
    .meta({ examples: ['https://access.redhat.com'], readOnly: true })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceOfferingSchema = z.infer<typeof ServiceOfferingSchema>

export const ServiceOfferingIconSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  data: z.string().meta({ description: 'Raw icon data', readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z
    .string()
    .meta({ examples: ['icon-mariadb'], readOnly: true })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceOfferingIconSchema = z.infer<typeof ServiceOfferingIconSchema>

export const ServiceOfferingIconsCollectionSchema = z.object({
  data: z.array(ServiceOfferingIconSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServiceOfferingIconsCollectionSchema = z.infer<
  typeof ServiceOfferingIconsCollectionSchema
>

export const ServiceOfferingNodeSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  extra: z.object({}).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  root_service_offering_id: IDSchema.exactOptional(),
  service_inventory_id: IDSchema.exactOptional(),
  service_offering_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().exactOptional(),
  source_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceOfferingNodeSchema = z.infer<typeof ServiceOfferingNodeSchema>

export const ServiceOfferingNodesCollectionSchema = z.object({
  data: z.array(ServiceOfferingNodeSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServiceOfferingNodesCollectionSchema = z.infer<
  typeof ServiceOfferingNodesCollectionSchema
>

export const ServiceOfferingsCollectionSchema = z.object({
  data: z.array(ServiceOfferingSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServiceOfferingsCollectionSchema = z.infer<typeof ServiceOfferingsCollectionSchema>

export const ServicePlanSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  create_json_schema: z.object({}).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z
    .string()
    .meta({ examples: ['This is a sample description for a provider'], readOnly: true })
    .exactOptional(),
  extra: z
    .object({})
    .meta({ description: 'Extra information about this object in JSON format', readOnly: true })
    .exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample Provider'], readOnly: true })
    .exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  resource_version: z.string().meta({ readOnly: true }).exactOptional(),
  service_offering_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.uuid().meta({ readOnly: true }).exactOptional(),
  update_json_schema: z.string().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServicePlanSchema = z.infer<typeof ServicePlanSchema>

export const ServicePlansCollectionSchema = z.object({
  data: z.array(ServicePlanSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type ServicePlansCollectionSchema = z.infer<typeof ServicePlansCollectionSchema>

export const SourceSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  availability_message: z.string().meta({ readOnly: true }).exactOptional(),
  availability_status: z
    .string()
    .meta({ examples: ['The availability status of source'] })
    .exactOptional(),
  cloud_connector_id: z
    .string()
    .meta({ examples: ['The GUID of the RedHat connect client being used'], readOnly: true })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().default(false).meta({ readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  info: z
    .object({})
    .meta({ examples: ['The version of Tower being used'], readOnly: true })
    .exactOptional(),
  last_available_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  last_checked_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  last_refresh_message: z.string().meta({ readOnly: true }).exactOptional(),
  last_successful_refresh_at: z.iso
    .datetime({ offset: true })
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['The Source Name'], readOnly: true })
    .exactOptional(),
  previous_sha: z.string().meta({ readOnly: true }).exactOptional(),
  previous_size: z.int().meta({ readOnly: true }).exactOptional(),
  refresh_finished_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  refresh_started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  refresh_state: z.string().exactOptional(),
  refresh_task_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  uid: z.string().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type SourceSchema = z.infer<typeof SourceSchema>

export const SourcesCollectionSchema = z.object({
  data: z.array(SourceSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type SourcesCollectionSchema = z.infer<typeof SourcesCollectionSchema>

export const TagSchema = z.strictObject({
  tag: z
    .string()
    .meta({ examples: ['/namespace/architecture=x86_64'] })
    .exactOptional(),
})

export type TagSchema = z.infer<typeof TagSchema>

export const TagsCollectionSchema = z.object({
  data: z.array(TagSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type TagsCollectionSchema = z.infer<typeof TagsCollectionSchema>

export const TasksCollectionSchema = z.object({
  data: z.array(TaskSchema).exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  meta: CollectionMetadataSchema.exactOptional(),
})

export type TasksCollectionSchema = z.infer<typeof TasksCollectionSchema>

export const TenantSchema = z.object({
  description: z
    .string()
    .meta({ examples: ['Description of the Tenant'], readOnly: true })
    .exactOptional(),
  external_tenant: z
    .string()
    .meta({ examples: ['External tenant identifier'], readOnly: true })
    .exactOptional(),
  id: IDSchema.exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample Tenant'], readOnly: true })
    .exactOptional(),
})

export type TenantSchema = z.infer<typeof TenantSchema>

export const TowingTaskSchema = TaskSchema

export type TowingTaskSchema = z.infer<typeof TowingTaskSchema>
