import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiSchema,
  AuthenticationSchema,
  BackendSchema,
  BillingSchema,
  ConfigSourceSchema,
  ContextSchema,
  ControlSchema,
  CustomErrorSchema,
  DeleteServiceStrategySchema,
  DocumentationSchema,
  EndpointSchema,
  EnumSchema,
  GenerateConfigReportResponseSchema,
  GetPolicyOptionsSchema,
  HttpSchema,
  ListOperationsResponseSchema,
  ListServiceConfigsResponseSchema,
  ListServiceRolloutsResponseSchema,
  ListServicesResponseSchema,
  LogDescriptorSchema,
  LoggingSchema,
  ManagedServiceSchema,
  MetricDescriptorSchema,
  MonitoredResourceDescriptorSchema,
  MonitoringSchema,
  OperationSchema,
  PolicySchema,
  PublishingSchema,
  QuotaSchema,
  RolloutSchema,
  ServiceSchema,
  SourceInfoSchema,
  SystemParametersSchema,
  TestIamPermissionsResponseSchema,
  TrafficPercentStrategySchema,
  TypeSchema,
  UsageSchema,
} from '../components'

export const getV1Operations = os
  .route({
    method: 'GET',
    path: '/v1/operations',
    tags: ['operations'],
    description: 'Lists service operations that match the specified filter in the request.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      name: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Services = os
  .route({
    method: 'GET',
    path: '/v1/services',
    tags: ['services'],
    description:
      'Lists managed services. Returns all public services. For authenticated users, also returns all services the calling user has "servicemanagement.services.get" permission for.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      consumerId: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      producerProjectId: z.string().exactOptional(),
    }),
  )
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Services = os
  .route({
    method: 'POST',
    path: '/v1/services',
    tags: ['services'],
    description:
      'Creates a new managed service. A managed service is immutable, and is subject to mandatory 30-day data retention. You cannot move a service or recreate it within 30 days after deletion. One producer project can own no more than 500 services. For security and reliability purposes, a production service should be hosted in a dedicated producer project. Operation',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      producerProjectId: z
        .string()
        .meta({ description: 'ID of the project that produces and owns this service.' })
        .exactOptional(),
      serviceName: z
        .string()
        .meta({
          description:
            'The name of the service. See the [overview](https://cloud.google.com/service-infrastructure/docs/overview) for naming requirements.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServicesServiceName = os
  .route({
    method: 'GET',
    path: '/v1/services/{serviceName}',
    tags: ['services'],
    description: 'Gets a managed service. Authentication is required unless the service is public.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ManagedServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ServicesServiceName = os
  .route({
    method: 'DELETE',
    path: '/v1/services/{serviceName}',
    tags: ['services'],
    description:
      'Deletes a managed service. This method will change the service to the `Soft-Delete` state for 30 days. Within this period, service producers may call UndeleteService to restore the service. After 30 days, the service will be permanently deleted. Operation',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServicesServiceNameConfig = os
  .route({
    method: 'GET',
    path: '/v1/services/{serviceName}/config',
    tags: ['services'],
    description: 'Gets a service configuration (version) for a managed service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      configId: z.string().exactOptional(),
      view: z.enum(['BASIC', 'FULL']).exactOptional(),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServicesServiceNameConfigs = os
  .route({
    method: 'GET',
    path: '/v1/services/{serviceName}/configs',
    tags: ['services'],
    description:
      'Lists the history of the service configuration for a managed service, from the newest to the oldest.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListServiceConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ServicesServiceNameConfigs = os
  .route({
    method: 'POST',
    path: '/v1/services/{serviceName}/configs',
    tags: ['services'],
    description:
      'Creates a new service configuration (version) for a managed service. This method only stores the service configuration. To roll out the service configuration to backend systems please call CreateServiceRollout. Only the 100 most recent service configurations and ones referenced by existing rollouts are kept for each service. The rest will be deleted eventually.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      apis: z
        .array(ApiSchema)
        .meta({
          description:
            'A list of API interfaces exported by this service. Only the `name` field of the google.protobuf.Api needs to be provided by the configuration author, as the remaining fields will be derived from the IDL during the normalization process. It is an error to specify an API interface here which cannot be resolved against the associated IDL files.',
        })
        .exactOptional(),
      authentication: AuthenticationSchema.exactOptional(),
      backend: BackendSchema.exactOptional(),
      billing: BillingSchema.exactOptional(),
      configVersion: z
        .uint32()
        .meta({
          description:
            'Obsolete. Do not use. This field has no semantic meaning. The service config compiler always sets this field to `3`.',
        })
        .exactOptional(),
      context: ContextSchema.exactOptional(),
      control: ControlSchema.exactOptional(),
      customError: CustomErrorSchema.exactOptional(),
      documentation: DocumentationSchema.exactOptional(),
      endpoints: z
        .array(EndpointSchema)
        .meta({
          description:
            'Configuration for network endpoints. If this is empty, then an endpoint with the same name as the service is automatically generated to service all defined APIs.',
        })
        .exactOptional(),
      enums: z
        .array(EnumSchema)
        .meta({
          description:
            'A list of all enum types included in this API service. Enums referenced directly or indirectly by the `apis` are automatically included. Enums which are not referenced but shall be included should be listed here by name by the configuration author. Example: enums: - name: google.someapi.v1.SomeEnum',
        })
        .exactOptional(),
      http: HttpSchema.exactOptional(),
      id: z
        .string()
        .meta({
          description:
            "A unique ID for a specific instance of this message, typically assigned by the client for tracking purpose. Must be no longer than 63 characters and only lower case letters, digits, '.', '_' and '-' are allowed. If empty, the server may choose to generate one instead.",
        })
        .exactOptional(),
      logging: LoggingSchema.exactOptional(),
      logs: z
        .array(LogDescriptorSchema)
        .meta({ description: 'Defines the logs used by this service.' })
        .exactOptional(),
      metrics: z
        .array(MetricDescriptorSchema)
        .meta({ description: 'Defines the metrics used by this service.' })
        .exactOptional(),
      monitoredResources: z
        .array(MonitoredResourceDescriptorSchema)
        .meta({
          description:
            'Defines the monitored resources used by this service. This is required by the Service.monitoring and Service.logging configurations.',
        })
        .exactOptional(),
      monitoring: MonitoringSchema.exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The service name, which is a DNS-like logical identifier for the service, such as `calendar.googleapis.com`. The service name typically goes through DNS verification to make sure the owner of the service also owns the DNS name.',
        })
        .exactOptional(),
      producerProjectId: z
        .string()
        .meta({ description: 'The Google project that owns this service.' })
        .exactOptional(),
      publishing: PublishingSchema.exactOptional(),
      quota: QuotaSchema.exactOptional(),
      sourceInfo: SourceInfoSchema.exactOptional(),
      systemParameters: SystemParametersSchema.exactOptional(),
      systemTypes: z
        .array(TypeSchema)
        .meta({
          description:
            'A list of all proto message types included in this API service. It serves similar purpose as [google.api.Service.types], except that these types are not needed by user-defined APIs. Therefore, they will not show up in the generated discovery doc. This field should only be used to define system APIs in ESF.',
        })
        .exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'The product title for this service, it is the name displayed in Google Cloud Console.',
        })
        .exactOptional(),
      types: z
        .array(TypeSchema)
        .meta({
          description:
            'A list of all proto message types included in this API service. Types referenced directly or indirectly by the `apis` are automatically included. Messages which are not referenced but shall be included, such as types used by the `google.protobuf.Any` type, should be listed here by name by the configuration author. Example: types: - name: google.protobuf.Int32',
        })
        .exactOptional(),
      usage: UsageSchema.exactOptional(),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServicesServiceNameConfigsConfigId = os
  .route({
    method: 'GET',
    path: '/v1/services/{serviceName}/configs/{configId}',
    tags: ['services'],
    description: 'Gets a service configuration (version) for a managed service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      configId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      view: z.enum(['BASIC', 'FULL']).exactOptional(),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ServicesServiceNameConfigsSubmit = os
  .route({
    method: 'POST',
    path: '/v1/services/{serviceName}/configs:submit',
    tags: ['services'],
    description:
      'Creates a new service configuration (version) for a managed service based on user-supplied configuration source files (for example: OpenAPI Specification). This method stores the source configurations as well as the generated service configuration. To rollout the service configuration to other services, please call CreateServiceRollout. Only the 100 most recent configuration sources and ones referenced by existing service configurtions are kept for each service. The rest will be deleted eventually. Operation',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      configSource: ConfigSourceSchema.exactOptional(),
      validateOnly: z
        .boolean()
        .meta({
          description:
            'Optional. If set, this will result in the generation of a `google.api.Service` configuration based on the `ConfigSource` provided, but the generated config and the sources will NOT be persisted.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServicesServiceNameRollouts = os
  .route({
    method: 'GET',
    path: '/v1/services/{serviceName}/rollouts',
    tags: ['services'],
    description:
      'Lists the history of the service configuration rollouts for a managed service, from the newest to the oldest.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListServiceRolloutsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ServicesServiceNameRollouts = os
  .route({
    method: 'POST',
    path: '/v1/services/{serviceName}/rollouts',
    tags: ['services'],
    description:
      'Creates a new service configuration rollout. Based on rollout, the Google Service Management will roll out the service configurations to different backend services. For example, the logging configuration will be pushed to Google Cloud Logging. Please note that any previous pending and running Rollouts and associated Operations will be automatically cancelled so that the latest Rollout will not be blocked by previous Rollouts. Only the 100 most recent (in any state) and the last 10 successful (if not already part of the set of 100 most recent) rollouts are kept for each service. The rest will be deleted eventually. Operation',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Creation time of the rollout. Readonly.' })
        .exactOptional(),
      createdBy: z
        .string()
        .meta({ description: 'The user who created the Rollout. Readonly.' })
        .exactOptional(),
      deleteServiceStrategy: DeleteServiceStrategySchema.exactOptional(),
      rolloutId: z
        .string()
        .meta({
          description:
            "Optional. Unique identifier of this Rollout. Must be no longer than 63 characters and only lower case letters, digits, '.', '_' and '-' are allowed. If not specified by client, the server will generate one. The generated id will have the form of , where \"date\" is the create date in ISO 8601 format. \"revision number\" is a monotonically increasing positive number that is reset every day for each service. An example of the generated rollout_id is '2016-02-16r1'",
        })
        .exactOptional(),
      status: z
        .enum([
          'ROLLOUT_STATUS_UNSPECIFIED',
          'IN_PROGRESS',
          'SUCCESS',
          'CANCELLED',
          'FAILED',
          'PENDING',
          'FAILED_ROLLED_BACK',
        ])
        .meta({
          description:
            'The status of this rollout. Readonly. In case of a failed rollout, the system will automatically rollback to the current Rollout version. Readonly.',
        })
        .exactOptional(),
      trafficPercentStrategy: TrafficPercentStrategySchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServicesServiceNameRolloutsRolloutId = os
  .route({
    method: 'GET',
    path: '/v1/services/{serviceName}/rollouts/{rolloutId}',
    tags: ['services'],
    description: 'Gets a service configuration rollout.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      rolloutId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(RolloutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ServicesServiceNameUndelete = os
  .route({
    method: 'POST',
    path: '/v1/services/{serviceName}:undelete',
    tags: ['services'],
    description:
      'Revives a previously deleted managed service. The method restores the service using the configuration at the time the service was deleted. The target service must exist and must have been deleted within the last 30 days. Operation',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      serviceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ServicesGenerateConfigReport = os
  .route({
    method: 'POST',
    path: '/v1/services:generateConfigReport',
    tags: ['services'],
    description:
      'Generates and returns a report (errors, warnings and changes from existing configurations) associated with GenerateConfigReportRequest.new_value If GenerateConfigReportRequest.old_value is specified, GenerateConfigReportRequest will contain a single ChangeReport based on the comparison between GenerateConfigReportRequest.new_value and GenerateConfigReportRequest.old_value. If GenerateConfigReportRequest.old_value is not specified, this method will compare GenerateConfigReportRequest.new_value with the last pushed service configuration.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      newConfig: z
        .record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        )
        .meta({
          description:
            'Required. Service configuration for which we want to generate the report. For this version of API, the supported types are google.api.servicemanagement.v1.ConfigRef, google.api.servicemanagement.v1.ConfigSource, and google.api.Service',
        })
        .exactOptional(),
      oldConfig: z
        .record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        )
        .meta({
          description:
            'Optional. Service configuration against which the comparison will be done. For this version of API, the supported types are google.api.servicemanagement.v1.ConfigRef, google.api.servicemanagement.v1.ConfigSource, and google.api.Service',
        })
        .exactOptional(),
    }),
  )
  .output(GenerateConfigReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['operations'],
    description:
      'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceGetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:getIamPolicy',
    tags: ['services'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      options: GetPolicyOptionsSchema.exactOptional(),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:setIamPolicy',
    tags: ['services'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      policy: PolicySchema.exactOptional(),
      updateMask: z
        .string()
        .meta({
          description:
            'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        })
        .exactOptional(),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:testIamPermissions',
    tags: ['services'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      permissions: z
        .array(z.string())
        .meta({
          description:
            'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        })
        .exactOptional(),
    }),
  )
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
