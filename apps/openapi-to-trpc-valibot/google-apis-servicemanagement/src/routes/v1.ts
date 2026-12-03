import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Operations: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          name: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Services: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          consumerId: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          producerProjectId: v.string(),
        }),
      ),
    )
    .output(ListServicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Services: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          producerProjectId: v.pipe(
            v.string(),
            v.description('ID of the project that produces and owns this service.'),
          ),
          serviceName: v.pipe(
            v.string(),
            v.description(
              'The name of the service. See the [overview](https://cloud.google.com/service-infrastructure/docs/overview) for naming requirements.',
            ),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicesServiceName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
      }),
    )
    .output(ManagedServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServicesServiceName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicesServiceNameConfig: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        configId: v.optional(v.string()),
        view: v.optional(v.picklist(['BASIC', 'FULL'])),
      }),
    )
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicesServiceNameConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListServiceConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServicesServiceNameConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        apis: v.optional(
          v.pipe(
            v.array(ApiSchema),
            v.description(
              'A list of API interfaces exported by this service. Only the `name` field of the google.protobuf.Api needs to be provided by the configuration author, as the remaining fields will be derived from the IDL during the normalization process. It is an error to specify an API interface here which cannot be resolved against the associated IDL files.',
            ),
          ),
        ),
        authentication: v.optional(
          v.pipe(AuthenticationSchema, v.description('Auth configuration.')),
        ),
        backend: v.optional(v.pipe(BackendSchema, v.description('API backend configuration.'))),
        billing: v.optional(v.pipe(BillingSchema, v.description('Billing configuration.'))),
        configVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description(
              'Obsolete. Do not use. This field has no semantic meaning. The service config compiler always sets this field to `3`.',
            ),
          ),
        ),
        context: v.optional(v.pipe(ContextSchema, v.description('Context configuration.'))),
        control: v.optional(
          v.pipe(ControlSchema, v.description('Configuration for the service control plane.')),
        ),
        customError: v.optional(
          v.pipe(CustomErrorSchema, v.description('Custom error configuration.')),
        ),
        documentation: v.optional(
          v.pipe(DocumentationSchema, v.description('Additional API documentation.')),
        ),
        endpoints: v.optional(
          v.pipe(
            v.array(EndpointSchema),
            v.description(
              'Configuration for network endpoints. If this is empty, then an endpoint with the same name as the service is automatically generated to service all defined APIs.',
            ),
          ),
        ),
        enums: v.optional(
          v.pipe(
            v.array(EnumSchema),
            v.description(
              'A list of all enum types included in this API service. Enums referenced directly or indirectly by the `apis` are automatically included. Enums which are not referenced but shall be included should be listed here by name by the configuration author. Example: enums: - name: google.someapi.v1.SomeEnum',
            ),
          ),
        ),
        http: v.optional(v.pipe(HttpSchema, v.description('HTTP configuration.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A unique ID for a specific instance of this message, typically assigned by the client for tracking purpose. Must be no longer than 63 characters and only lower case letters, digits, '.', '_' and '-' are allowed. If empty, the server may choose to generate one instead.",
            ),
          ),
        ),
        logging: v.optional(v.pipe(LoggingSchema, v.description('Logging configuration.'))),
        logs: v.optional(
          v.pipe(
            v.array(LogDescriptorSchema),
            v.description('Defines the logs used by this service.'),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(MetricDescriptorSchema),
            v.description('Defines the metrics used by this service.'),
          ),
        ),
        monitoredResources: v.optional(
          v.pipe(
            v.array(MonitoredResourceDescriptorSchema),
            v.description(
              'Defines the monitored resources used by this service. This is required by the Service.monitoring and Service.logging configurations.',
            ),
          ),
        ),
        monitoring: v.optional(
          v.pipe(MonitoringSchema, v.description('Monitoring configuration.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The service name, which is a DNS-like logical identifier for the service, such as `calendar.googleapis.com`. The service name typically goes through DNS verification to make sure the owner of the service also owns the DNS name.',
            ),
          ),
        ),
        producerProjectId: v.optional(
          v.pipe(v.string(), v.description('The Google project that owns this service.')),
        ),
        publishing: v.optional(
          v.pipe(
            PublishingSchema,
            v.description(
              'Settings for [Google Cloud Client libraries](https://cloud.google.com/apis/docs/cloud-client-libraries) generated from APIs defined as protocol buffers.',
            ),
          ),
        ),
        quota: v.optional(v.pipe(QuotaSchema, v.description('Quota configuration.'))),
        sourceInfo: v.optional(
          v.pipe(
            SourceInfoSchema,
            v.description(
              'Output only. The source information for this configuration if available.',
            ),
          ),
        ),
        systemParameters: v.optional(
          v.pipe(SystemParametersSchema, v.description('System parameter configuration.')),
        ),
        systemTypes: v.optional(
          v.pipe(
            v.array(TypeSchema),
            v.description(
              'A list of all proto message types included in this API service. It serves similar purpose as [google.api.Service.types], except that these types are not needed by user-defined APIs. Therefore, they will not show up in the generated discovery doc. This field should only be used to define system APIs in ESF.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The product title for this service, it is the name displayed in Google Cloud Console.',
            ),
          ),
        ),
        types: v.optional(
          v.pipe(
            v.array(TypeSchema),
            v.description(
              'A list of all proto message types included in this API service. Types referenced directly or indirectly by the `apis` are automatically included. Messages which are not referenced but shall be included, such as types used by the `google.protobuf.Any` type, should be listed here by name by the configuration author. Example: types: - name: google.protobuf.Int32',
            ),
          ),
        ),
        usage: v.optional(
          v.pipe(UsageSchema, v.description('Configuration controlling usage of this service.')),
        ),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicesServiceNameConfigsConfigId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        configId: v.string(),
        view: v.optional(v.picklist(['BASIC', 'FULL'])),
      }),
    )
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServicesServiceNameConfigsSubmit: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        configSource: v.optional(
          v.pipe(
            ConfigSourceSchema,
            v.description('Required. The source configuration for the service.'),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. If set, this will result in the generation of a `google.api.Service` configuration based on the `ConfigSource` provided, but the generated config and the sources will NOT be persisted.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicesServiceNameRollouts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListServiceRolloutsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServicesServiceNameRollouts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        createTime: v.optional(
          v.pipe(v.string(), v.description('Creation time of the rollout. Readonly.')),
        ),
        createdBy: v.optional(
          v.pipe(v.string(), v.description('The user who created the Rollout. Readonly.')),
        ),
        deleteServiceStrategy: v.optional(
          v.pipe(
            DeleteServiceStrategySchema,
            v.description(
              'The strategy associated with a rollout to delete a `ManagedService`. Readonly.',
            ),
          ),
        ),
        rolloutId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Unique identifier of this Rollout. Must be no longer than 63 characters and only lower case letters, digits, '.', '_' and '-' are allowed. If not specified by client, the server will generate one. The generated id will have the form of , where \"date\" is the create date in ISO 8601 format. \"revision number\" is a monotonically increasing positive number that is reset every day for each service. An example of the generated rollout_id is '2016-02-16r1'",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'ROLLOUT_STATUS_UNSPECIFIED',
              'IN_PROGRESS',
              'SUCCESS',
              'CANCELLED',
              'FAILED',
              'PENDING',
              'FAILED_ROLLED_BACK',
            ]),
            v.description(
              'The status of this rollout. Readonly. In case of a failed rollout, the system will automatically rollback to the current Rollout version. Readonly.',
            ),
          ),
        ),
        trafficPercentStrategy: v.optional(
          v.pipe(
            TrafficPercentStrategySchema,
            v.description(
              'Google Service Control selects service configurations based on traffic percentage.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicesServiceNameRolloutsRolloutId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        rolloutId: v.string(),
      }),
    )
    .output(RolloutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServicesServiceNameUndelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServicesGenerateConfigReport: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          newConfig: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
            v.description(
              'Required. Service configuration for which we want to generate the report. For this version of API, the supported types are google.api.servicemanagement.v1.ConfigRef, google.api.servicemanagement.v1.ConfigSource, and google.api.Service',
            ),
          ),
          oldConfig: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
            v.description(
              'Optional. Service configuration against which the comparison will be done. For this version of API, the supported types are google.api.servicemanagement.v1.ConfigRef, google.api.servicemanagement.v1.ConfigSource, and google.api.Service',
            ),
          ),
        }),
      ),
    )
    .output(GenerateConfigReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceGetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        options: v.optional(
          v.pipe(
            GetPolicyOptionsSchema,
            v.description(
              'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
