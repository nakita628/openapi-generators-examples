import { oc } from '@orpc/contract'
import * as z from 'zod'
import { GoogleIamV1PolicySchema } from './components'

export const contract = {
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'GetBinding returns the binding information.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    ),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description:
        'Unbinds from a service instance.\nFor synchronous/asynchronous request details see CreateServiceInstance\nmethod.\nIf binding does not exist HTTP 410 status will be returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        acceptsIncomplete: z.stringbool().exactOptional(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    ),
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description:
        'Updates an existing service instance.\nSee CreateServiceInstance for possible response codes.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        acceptsIncomplete: z.stringbool().exactOptional(),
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
    ),
  getV1beta1NameLastOperation: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/last_operation',
      tags: ['projects'],
      description:
        'Returns the state of the last operation for the binding.\nOnly last (or current) operation can be polled.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        operation: z.string().exactOptional(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    ),
  getV1beta1ParentBindings: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/bindings',
      tags: ['projects'],
      description: 'Lists all the bindings in the instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
  getV1beta1ParentBrokers: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/brokers',
      tags: ['projects'],
      description: 'ListBrokers lists brokers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
  postV1beta1ParentBrokers: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/brokers',
      tags: ['projects'],
      description: 'CreateBroker creates a Broker.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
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
    ),
  getV1beta1ParentInstances: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/instances',
      tags: ['projects'],
      description:
        'Lists all the instances in the brokers\nThis API is an extension and not part of the OSB spec.\nHence the path is a standard Google API URL.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
  putV1beta1ParentServiceBindingsBindingId: oc
    .route({
      method: 'PUT',
      path: '/v1beta1/{parent}/service_bindings/{binding_id}',
      tags: ['projects'],
      description:
        'CreateBinding generates a service binding to an existing service instance.\nSee ProviServiceInstance for async operation details.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        binding_id: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        acceptsIncomplete: z.stringbool().exactOptional(),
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
    ),
  getV1beta1ParentV2Catalog: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/v2/catalog',
      tags: ['projects'],
      description:
        'Lists all the Services registered with this broker for consumption for\ngiven service registry broker, which contains an set of services.\nNote, that Service producer API is separate from Broker API.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
  putV1beta1ParentV2ServiceInstancesInstanceId: oc
    .route({
      method: 'PUT',
      path: '/v1beta1/{parent}/v2/service_instances/{instance_id}',
      tags: ['projects'],
      description:
        'Provisions a service instance.\nIf `request.accepts_incomplete` is false and Broker cannot execute request\nsynchronously HTTP 422 error will be returned along with\nFAILED_PRECONDITION status.\nIf `request.accepts_incomplete` is true and the Broker decides to execute\nresource asynchronously then HTTP 202 response code will be returned and a\nvalid polling operation in the response will be included.\nIf Broker executes the request synchronously and it succeeds HTTP 201\nresponse will be furnished.\nIf identical instance exists, then HTTP 200 response will be returned.\nIf an instance with identical ID but mismatching parameters exists, then\nHTTP 409 status code will be returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        instance_id: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        acceptsIncomplete: z.stringbool().exactOptional(),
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
    ),
  getV1beta1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{resource}:getIamPolicy',
      tags: ['v1beta1'],
      description:
        'Gets the access control policy for a resource.\nReturns an empty policy if the resource exists and does not have a policy\nset.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        'options.requestedPolicyVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postV1beta1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:setIamPolicy',
      tags: ['v1beta1'],
      description:
        'Sets the access control policy on the specified resource. Replaces any\nexisting policy.\n\nCan return Public Errors: NOT_FOUND, INVALID_ARGUMENT and PERMISSION_DENIED',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        policy: GoogleIamV1PolicySchema.exactOptional(),
      }),
    ),
  postV1beta1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:testIamPermissions',
      tags: ['v1beta1'],
      description:
        'Returns permissions that a caller has on the specified resource.\nIf the resource does not exist, this will return an empty set of\npermissions, not a NOT_FOUND error.\n\nNote: This operation is designed to be used for building permission-aware\nUIs and command-line tools, not for authorization checking. This operation\nmay "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        prettyPrint: z.stringbool().default(true).exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
          })
          .exactOptional(),
      }),
    ),
}
