import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuthoritySchema,
  EmptySchema,
  GenerateConnectManifestResponseSchema,
  GenerateExclusivityManifestResponseSchema,
  ListLocationsResponseSchema,
  ListMembershipsResponseSchema,
  ListOperationsResponseSchema,
  MembershipEndpointSchema,
  MembershipStateSchema,
  MonitoringConfigSchema,
  OperationSchema,
  PolicySchema,
  TestIamPermissionsResponseSchema,
  ValidateExclusivityResponseSchema,
} from '../components'

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestId?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta1Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Updates an existing Membership.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
      'updateMask?': type('string'),
      'authority?': AuthoritySchema,
      'createTime?': type('string').describe('Output only. When the Membership was created.'),
      'deleteTime?': type('string').describe('Output only. When the Membership was deleted.'),
      'description?': type('string').describe(
        'Optional. Description of this membership, limited to 63 characters. Must match the regex: `a-zA-Z0-9*`',
      ),
      'endpoint?': MembershipEndpointSchema,
      'externalId?': type('string').describe(
        'Optional. An externally-generated and managed ID for this Membership. This ID may be modified after creation, but this is not recommended. For GKE clusters, external_id is managed by the Hub API and updates will be ignored. The ID must match the regex: `a-zA-Z0-9*` If this Membership represents a Kubernetes cluster, this value should be set to the UID of the `kube-system` namespace object.',
      ),
      'infrastructureType?': type(
        "'INFRASTRUCTURE_TYPE_UNSPECIFIED' | 'ON_PREM' | 'MULTI_CLOUD'",
      ).describe('Optional. The infrastructure type this Membership is running on.'),
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. GCP labels for this membership.',
      ),
      'lastConnectionTime?': type('string').describe(
        'Output only. For clusters using Connect, the timestamp of the most recent connection established with Google Cloud. This time is updated every several minutes, not continuously. For clusters that do not use GKE Connect, or that have never connected successfully, this field will be unset.',
      ),
      'monitoringConfig?': MonitoringConfigSchema,
      'state?': MembershipStateSchema,
      'uniqueId?': type('string').describe(
        'Output only. Google-generated UUID for this resource. This is unique across all Membership resources. If a Membership resource is deleted and another resource with the same name is created, it gets a different unique_id.',
      ),
      'updateTime?': type('string').describe('Output only. When the Membership was last updated.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameGenerateConnectManifest = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}:generateConnectManifest',
    tags: ['projects'],
    description:
      'Generates the manifest for deployment of the GKE connect agent. **This method is used internally by Google-provided libraries.** Most clients should not need to call this method directly.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'connectAgent.name?': type('string'),
      'connectAgent.namespace?': type('string'),
      'connectAgent.proxy?': type('string'),
      'imagePullSecretContent?': type('string'),
      'isUpgrade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'registry?': type('string'),
      'version?': type('string'),
    }),
  )
  .output(GenerateConnectManifestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameGenerateExclusivityManifest = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}:generateExclusivityManifest',
    tags: ['projects'],
    description:
      'GenerateExclusivityManifest generates the manifests to update the exclusivity artifacts in the cluster if needed. Exclusivity artifacts include the Membership custom resource definition (CRD) and the singleton Membership custom resource (CR). Combined with ValidateExclusivity, exclusivity artifacts guarantee that a Kubernetes cluster is only registered to a single GKE Hub. The Membership CRD is versioned, and may require conversion when the GKE Hub API server begins serving a newer version of the CRD and corresponding CR. The response will be the converted CRD and CR if there are any differences between the versions.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'crManifest?': type('string'),
      'crdManifest?': type('string'),
    }),
  )
  .output(GenerateExclusivityManifestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentMemberships = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/memberships',
    tags: ['projects'],
    description: 'Lists Memberships in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentMemberships = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/memberships',
    tags: ['projects'],
    description:
      'Creates a new Membership. **This is currently only supported for GKE clusters on Google Cloud**. To register other clusters, follow the instructions at https://cloud.google.com/anthos/multicluster-management/connect/registering-a-cluster.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'membershipId?': type('string'),
      'requestId?': type('string'),
      'authority?': AuthoritySchema,
      'createTime?': type('string').describe('Output only. When the Membership was created.'),
      'deleteTime?': type('string').describe('Output only. When the Membership was deleted.'),
      'description?': type('string').describe(
        'Optional. Description of this membership, limited to 63 characters. Must match the regex: `a-zA-Z0-9*`',
      ),
      'endpoint?': MembershipEndpointSchema,
      'externalId?': type('string').describe(
        'Optional. An externally-generated and managed ID for this Membership. This ID may be modified after creation, but this is not recommended. For GKE clusters, external_id is managed by the Hub API and updates will be ignored. The ID must match the regex: `a-zA-Z0-9*` If this Membership represents a Kubernetes cluster, this value should be set to the UID of the `kube-system` namespace object.',
      ),
      'infrastructureType?': type(
        "'INFRASTRUCTURE_TYPE_UNSPECIFIED' | 'ON_PREM' | 'MULTI_CLOUD'",
      ).describe('Optional. The infrastructure type this Membership is running on.'),
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. GCP labels for this membership.',
      ),
      'lastConnectionTime?': type('string').describe(
        'Output only. For clusters using Connect, the timestamp of the most recent connection established with Google Cloud. This time is updated every several minutes, not continuously. For clusters that do not use GKE Connect, or that have never connected successfully, this field will be unset.',
      ),
      'monitoringConfig?': MonitoringConfigSchema,
      'name?': type('string').describe(
        'Output only. The full, unique name of this Membership resource in the format `projects/*/locations/*/memberships/{membership_id}`, set during creation. `membership_id` must be a valid RFC 1123 compliant DNS label: 1. At most 63 characters in length 2. It must consist of lower case alphanumeric characters or `-` 3. It must start and end with an alphanumeric character Which can be expressed as the regex: `[a-z0-9]([-a-z0-9]*[a-z0-9])?`, with a maximum length of 63 characters.',
      ),
      'state?': MembershipStateSchema,
      'uniqueId?': type('string').describe(
        'Output only. Google-generated UUID for this resource. This is unique across all Membership resources. If a Membership resource is deleted and another resource with the same name is created, it gets a different unique_id.',
      ),
      'updateTime?': type('string').describe('Output only. When the Membership was last updated.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentMembershipsValidateExclusivity = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/memberships:validateExclusivity',
    tags: ['projects'],
    description:
      'ValidateExclusivity validates the state of exclusivity in the cluster. The validation does not depend on an existing Hub membership resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'crManifest?': type('string'),
      'intendedMembership?': type('string'),
    }),
  )
  .output(ValidateExclusivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'policy?': PolicySchema,
      'updateMask?': type('string').describe(
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      ),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
