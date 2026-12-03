import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        name: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        name: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        operation: v.optional(v.string()),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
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
      v.object({
        parent: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        binding_id: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        parent: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        instance_id: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        resource: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        'options.requestedPolicyVersion': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        resource: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        policy: v.optional(GoogleIamV1PolicySchema),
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
      v.object({
        resource: v.string(),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
            ),
          ),
        ),
      }),
    ),
}
