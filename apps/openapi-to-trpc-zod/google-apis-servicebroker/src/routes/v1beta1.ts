import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GoogleIamV1PolicySchema } from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        name: z.string(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        name: z.string(),
        acceptsIncomplete: z.boolean().exactOptional(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        name: z.string(),
        acceptsIncomplete: z.boolean().exactOptional(),
        context: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Timestamp for when the instance was created.' })
          .exactOptional(),
        deploymentName: z
          .string()
          .meta({
            description:
              'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
          })
          .exactOptional(),
        instance_id: z
          .string()
          .meta({
            description:
              'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
          })
          .exactOptional(),
        organization_guid: z
          .string()
          .meta({
            description:
              'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
          })
          .exactOptional(),
        plan_id: z
          .string()
          .meta({
            description:
              'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
          })
          .exactOptional(),
        previous_values: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
          })
          .exactOptional(),
        resourceName: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
          })
          .exactOptional(),
        service_id: z
          .string()
          .meta({
            description:
              'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
          })
          .exactOptional(),
        space_guid: z
          .string()
          .meta({
            description:
              'The identifier for the project space within the platform organization.\nRequired.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameLastOperation: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        name: z.string(),
        operation: z.string().exactOptional(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentBindings: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentBrokers: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentBrokers: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        parent: z.string(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Timestamp for when the broker was created.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentInstances: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1ParentServiceBindingsBindingId: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        parent: z.string(),
        binding_id: z.string(),
        acceptsIncomplete: z.boolean().exactOptional(),
        bind_resource: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Timestamp for when the binding was created.' })
          .exactOptional(),
        deploymentName: z
          .string()
          .meta({
            description:
              'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({ description: 'Configuration options for the service binding.' })
          .exactOptional(),
        plan_id: z
          .string()
          .meta({
            description:
              'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
          })
          .exactOptional(),
        resourceName: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
          })
          .exactOptional(),
        service_id: z
          .string()
          .meta({
            description:
              'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentV2Catalog: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1ParentV2ServiceInstancesInstanceId: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        parent: z.string(),
        instance_id: z.string(),
        acceptsIncomplete: z.boolean().exactOptional(),
        context: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Timestamp for when the instance was created.' })
          .exactOptional(),
        deploymentName: z
          .string()
          .meta({
            description:
              'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
          })
          .exactOptional(),
        organization_guid: z
          .string()
          .meta({
            description:
              'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
          })
          .exactOptional(),
        plan_id: z
          .string()
          .meta({
            description:
              'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
          })
          .exactOptional(),
        previous_values: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
          })
          .exactOptional(),
        resourceName: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
          })
          .exactOptional(),
        service_id: z
          .string()
          .meta({
            description:
              'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
          })
          .exactOptional(),
        space_guid: z
          .string()
          .meta({
            description:
              'The identifier for the project space within the platform organization.\nRequired.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        resource: z.string(),
        'options.requestedPolicyVersion': z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        resource: z.string(),
        policy: GoogleIamV1PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of\nthe policy is limited to a few 10s of KB. An empty policy is a\nvalid policy but certain Cloud Platform services (such as Projects)\nmight reject them.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
