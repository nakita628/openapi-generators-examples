import { os } from '@orpc/server'
import { type } from 'arktype'
import { GoogleIamV1PolicySchema } from '../components'

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'GetBinding returns the binding information.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'planId?': type('string'),
      'serviceId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      'Unbinds from a service instance.\nFor synchronous/asynchronous request details see CreateServiceInstance\nmethod.\nIf binding does not exist HTTP 410 status will be returned.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'planId?': type('string'),
      'serviceId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta1Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      'Updates an existing service instance.\nSee CreateServiceInstance for possible response codes.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'context?': type({
        '[string]': type('unknown').describe('Properties of the object.'),
      }).describe(
        'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
      ),
      'createTime?': type('string').describe(
        'Output only. Timestamp for when the instance was created.',
      ),
      'deploymentName?': type('string').describe(
        'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
      ),
      'description?': type('string').describe(
        'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
      ),
      'instance_id?': type('string').describe(
        'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
      ),
      'organization_guid?': type('string').describe(
        'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
      ),
      'parameters?': type({
        '[string]': type('unknown').describe('Properties of the object.'),
      }).describe(
        'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
      ),
      'plan_id?': type('string').describe(
        'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      ),
      'previous_values?': type({
        '[string]': type('unknown').describe('Properties of the object.'),
      }).describe(
        'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
      ),
      'resourceName?': type('string').describe(
        'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
      ),
      'service_id?': type('string').describe(
        'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      ),
      'space_guid?': type('string').describe(
        'The identifier for the project space within the platform organization.\nRequired.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameLastOperation = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/last_operation',
    tags: ['projects'],
    description:
      'Returns the state of the last operation for the binding.\nOnly last (or current) operation can be polled.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'operation?': type('string'),
      'planId?': type('string'),
      'serviceId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentBindings = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/bindings',
    tags: ['projects'],
    description: 'Lists all the bindings in the instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentBrokers = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/brokers',
    tags: ['projects'],
    description: 'ListBrokers lists brokers.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentBrokers = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/brokers',
    tags: ['projects'],
    description: 'CreateBroker creates a Broker.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createTime?': type('string').describe(
        'Output only. Timestamp for when the broker was created.',
      ),
      'name?': type('string').describe(
        'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
      ),
      'title?': type('string').describe(
        'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
      ),
      'url?': type('string').describe(
        'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentInstances = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/instances',
    tags: ['projects'],
    description:
      'Lists all the instances in the brokers\nThis API is an extension and not part of the OSB spec.\nHence the path is a standard Google API URL.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1beta1ParentServiceBindingsBindingId = os
  .route({
    method: 'PUT',
    path: '/v1beta1/{parent}/service_bindings/{binding_id}',
    tags: ['projects'],
    description:
      'CreateBinding generates a service binding to an existing service instance.\nSee ProviServiceInstance for async operation details.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      binding_id: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'bind_resource?': type({
        '[string]': type('unknown').describe('Properties of the object.'),
      }).describe(
        'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
      ),
      'createTime?': type('string').describe(
        'Output only. Timestamp for when the binding was created.',
      ),
      'deploymentName?': type('string').describe(
        'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
      ),
      'parameters?': type({
        '[string]': type('unknown').describe('Properties of the object.'),
      }).describe('Configuration options for the service binding.'),
      'plan_id?': type('string').describe(
        'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      ),
      'resourceName?': type('string').describe(
        'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
      ),
      'service_id?': type('string').describe(
        'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentV2Catalog = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/v2/catalog',
    tags: ['projects'],
    description:
      'Lists all the Services registered with this broker for consumption for\ngiven service registry broker, which contains an set of services.\nNote, that Service producer API is separate from Broker API.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1beta1ParentV2ServiceInstancesInstanceId = os
  .route({
    method: 'PUT',
    path: '/v1beta1/{parent}/v2/service_instances/{instance_id}',
    tags: ['projects'],
    description:
      'Provisions a service instance.\nIf `request.accepts_incomplete` is false and Broker cannot execute request\nsynchronously HTTP 422 error will be returned along with\nFAILED_PRECONDITION status.\nIf `request.accepts_incomplete` is true and the Broker decides to execute\nresource asynchronously then HTTP 202 response code will be returned and a\nvalid polling operation in the response will be included.\nIf Broker executes the request synchronously and it succeeds HTTP 201\nresponse will be furnished.\nIf identical instance exists, then HTTP 200 response will be returned.\nIf an instance with identical ID but mismatching parameters exists, then\nHTTP 409 status code will be returned.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      instance_id: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'context?': type({
        '[string]': type('unknown').describe('Properties of the object.'),
      }).describe(
        'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
      ),
      'createTime?': type('string').describe(
        'Output only. Timestamp for when the instance was created.',
      ),
      'deploymentName?': type('string').describe(
        'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
      ),
      'description?': type('string').describe(
        'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
      ),
      'organization_guid?': type('string').describe(
        'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
      ),
      'parameters?': type({
        '[string]': type('unknown').describe('Properties of the object.'),
      }).describe(
        'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
      ),
      'plan_id?': type('string').describe(
        'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      ),
      'previous_values?': type({
        '[string]': type('unknown').describe('Properties of the object.'),
      }).describe(
        'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
      ),
      'resourceName?': type('string').describe(
        'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
      ),
      'service_id?': type('string').describe(
        'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      ),
      'space_guid?': type('string').describe(
        'The identifier for the project space within the platform organization.\nRequired.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}:getIamPolicy',
    tags: ['v1beta1'],
    description:
      'Gets the access control policy for a resource.\nReturns an empty policy if the resource exists and does not have a policy\nset.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:setIamPolicy',
    tags: ['v1beta1'],
    description:
      'Sets the access control policy on the specified resource. Replaces any\nexisting policy.\n\nCan return Public Errors: NOT_FOUND, INVALID_ARGUMENT and PERMISSION_DENIED',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'policy?': GoogleIamV1PolicySchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:testIamPermissions',
    tags: ['v1beta1'],
    description:
      'Returns permissions that a caller has on the specified resource.\nIf the resource does not exist, this will return an empty set of\npermissions, not a NOT_FOUND error.\n\nNote: This operation is designed to be used for building permission-aware\nUIs and command-line tools, not for authorization checking. This operation\nmay "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'callback?': type('string'),
      'oauth_token?': type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'alt?': type("'json' | 'media' | 'proto'"),
      'access_token?': type('string'),
      'key?': type('string'),
      'upload_protocol?': type('string'),
      'quotaUser?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'permissions?': type('string[]').describe(
        "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
