import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GoogleIamV1PolicySchema } from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          name: Schema.String,
          planId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          name: Schema.String,
          acceptsIncomplete: Schema.optionalKey(Schema.Boolean),
          planId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          name: Schema.String,
          acceptsIncomplete: Schema.optionalKey(Schema.Boolean),
          context: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp for when the instance was created.',
            }),
          ),
          deploymentName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
            }),
          ),
          instance_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
            }),
          ),
          organization_guid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
            }),
          ),
          plan_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
            }),
          ),
          previous_values: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
            }),
          ),
          resourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
            }),
          ),
          service_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
            }),
          ),
          space_guid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier for the project space within the platform organization.\nRequired.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameLastOperation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          name: Schema.String,
          operation: Schema.optionalKey(Schema.String),
          planId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentBindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentBrokers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentBrokers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          parent: Schema.String,
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp for when the broker was created.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1ParentServiceBindingsBindingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          parent: Schema.String,
          binding_id: Schema.String,
          acceptsIncomplete: Schema.optionalKey(Schema.Boolean),
          bind_resource: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp for when the binding was created.',
            }),
          ),
          deploymentName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({ description: 'Configuration options for the service binding.' }),
          ),
          plan_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
            }),
          ),
          resourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
            }),
          ),
          service_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentV2Catalog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1ParentV2ServiceInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          parent: Schema.String,
          instance_id: Schema.String,
          acceptsIncomplete: Schema.optionalKey(Schema.Boolean),
          context: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp for when the instance was created.',
            }),
          ),
          deploymentName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
            }),
          ),
          organization_guid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
            }),
          ),
          plan_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
            }),
          ),
          previous_values: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
            }),
          ),
          resourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
            }),
          ),
          service_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
            }),
          ),
          space_guid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier for the project space within the platform organization.\nRequired.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          resource: Schema.String,
          'options.requestedPolicyVersion': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          resource: Schema.String,
          policy: Schema.optionalKey(
            GoogleIamV1PolicySchema.annotate({
              description:
                'REQUIRED: The complete policy to be applied to the `resource`. The size of\nthe policy is limited to a few 10s of KB. An empty policy is a\nvalid policy but certain Cloud Platform services (such as Projects)\nmight reject them.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          resource: Schema.String,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
