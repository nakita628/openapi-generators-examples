import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GoogleIamV1PolicySchema } from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        name: v.string(),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        name: v.string(),
        acceptsIncomplete: v.optional(v.boolean()),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        name: v.string(),
        acceptsIncomplete: v.optional(v.boolean()),
        context: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Timestamp for when the instance was created.'),
          ),
        ),
        deploymentName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
            ),
          ),
        ),
        instance_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
            ),
          ),
        ),
        organization_guid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
            ),
          ),
        ),
        plan_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
            ),
          ),
        ),
        previous_values: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
            ),
          ),
        ),
        resourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
            ),
          ),
        ),
        service_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
            ),
          ),
        ),
        space_guid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier for the project space within the platform organization.\nRequired.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameLastOperation: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        name: v.string(),
        operation: v.optional(v.string()),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentBindings: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentBrokers: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentBrokers: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        parent: v.string(),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Timestamp for when the broker was created.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentInstances: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1ParentServiceBindingsBindingId: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        parent: v.string(),
        binding_id: v.string(),
        acceptsIncomplete: v.optional(v.boolean()),
        bind_resource: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Timestamp for when the binding was created.'),
          ),
        ),
        deploymentName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description('Configuration options for the service binding.'),
          ),
        ),
        plan_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
            ),
          ),
        ),
        resourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
            ),
          ),
        ),
        service_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentV2Catalog: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1ParentV2ServiceInstancesInstanceId: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        parent: v.string(),
        instance_id: v.string(),
        acceptsIncomplete: v.optional(v.boolean()),
        context: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Timestamp for when the instance was created.'),
          ),
        ),
        deploymentName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
            ),
          ),
        ),
        organization_guid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
            ),
          ),
        ),
        plan_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
            ),
          ),
        ),
        previous_values: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
            ),
          ),
        ),
        resourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
            ),
          ),
        ),
        service_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
            ),
          ),
        ),
        space_guid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier for the project space within the platform organization.\nRequired.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        resource: v.string(),
        'options.requestedPolicyVersion': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            GoogleIamV1PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of\nthe policy is limited to a few 10s of KB. An empty policy is a\nvalid policy but certain Cloud Platform services (such as Projects)\nmight reject them.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
